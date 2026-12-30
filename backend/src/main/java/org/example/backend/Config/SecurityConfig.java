
package org.example.backend.Config;

import org.example.backend.auth.filter.JwtFilter;
import org.example.backend.auth.service.UserDetailService;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;

import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final UserDetailService userDetailService;
    private final JwtFilter jwtFilter;

    public SecurityConfig(
            UserDetailService userDetailService,
            JwtFilter jwtFilter
    ) {
        this.userDetailService = userDetailService;
        this.jwtFilter = jwtFilter;
    }

    // =====================================
    // PASSWORD ENCODER
    // =====================================

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // =====================================
    // CORS CONFIGURATION
    // =====================================

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();

        // Allowed frontend origins
        config.setAllowedOrigins(List.of(
                "http://localhost:5173",
                "http://127.0.0.1:5173",
                "https://zaheer-portfolio-one.vercel.app"
        ));

        // Allowed HTTP methods
        config.setAllowedMethods(List.of(
                "GET",
                "POST",
                "PUT",
                "PATCH",
                "DELETE",
                "OPTIONS"
        ));

        // Allowed request headers
        config.setAllowedHeaders(List.of(
                "Authorization",
                "Content-Type",
                "Accept",
                "Origin",
                "X-Requested-With"
        ));

        // Headers exposed to frontend
        config.setExposedHeaders(List.of(
                "Authorization"
        ));

        config.setAllowCredentials(true);

        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", config);

        return source;
    }

    // =====================================
    // SECURITY FILTER CHAIN
    // =====================================

    @Bean
    public SecurityFilterChain filterChain(
            HttpSecurity http
    ) throws Exception {

        http

                // CORS
                .cors(cors ->
                        cors.configurationSource(
                                corsConfigurationSource()
                        )
                )

                // CSRF
                .csrf(AbstractHttpConfigurer::disable)

                // Session management
                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                // Authorization rules
                .authorizeHttpRequests(auth -> auth

                        // Allow CORS preflight requests
                        .requestMatchers(
                                HttpMethod.OPTIONS,
                                "/**"
                        ).permitAll()

                        // Error endpoint
                        .requestMatchers("/error").permitAll()

                        // =====================================
                        // PUBLIC AUTHENTICATION APIs
                        // =====================================

                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/zaheer-portfolio/auth/login",
                                "/api/zaheer-portfolio/auth/pin-auth"
                        ).permitAll()

                        // =====================================
                        // PUBLIC PORTFOLIO GET APIs
                        // =====================================

                        .requestMatchers(
                                HttpMethod.GET,

                                "/api/zaheer-portfolio/hero",
                                "/api/zaheer-portfolio/about",
                                "/api/zaheer-portfolio/skills",
                                "/api/zaheer-portfolio/experiences",
                                "/api/zaheer-portfolio/education",
                                "/api/zaheer-portfolio/certifications",
                                "/api/zaheer-portfolio/services",

                                "/api/zaheer-portfolio/projects",
                                "/api/zaheer-portfolio/projects/**",

                                "/api/zaheer-portfolio/contact"
                        ).permitAll()

                        // Public contact form submission
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/zaheer-portfolio/contact"
                        ).permitAll()

                        // =====================================
                        // ALL REMAINING APIs REQUIRE AUTH
                        // =====================================

                        .anyRequest().authenticated()
                );

        // =====================================
        // JWT FILTER
        // =====================================

        http.addFilterBefore(
                jwtFilter,
                UsernamePasswordAuthenticationFilter.class
        );

        return http.build();
    }

    // =====================================
    // AUTHENTICATION MANAGER
    // =====================================

    @Bean
    public AuthenticationManager authenticationManager() {

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider(userDetailService);

        provider.setPasswordEncoder(passwordEncoder());

        return new ProviderManager(provider);
    }
}
