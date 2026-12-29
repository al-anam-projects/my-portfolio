
package org.example.backend.auth.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.example.backend.auth.service.UserDetailService;
import org.example.backend.auth.util.JwtUtils;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtils jwtUtils;
    private final UserDetailService userDetailService;

    public JwtFilter(
            JwtUtils jwtUtils,
            UserDetailService userDetailService
    ) {
        this.jwtUtils = jwtUtils;
        this.userDetailService = userDetailService;
    }

    // =====================================
    // SKIP CORS PREFLIGHT REQUESTS
    // =====================================

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {

        return "OPTIONS".equalsIgnoreCase(request.getMethod());
    }

    // =====================================
    // JWT FILTER
    // =====================================

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        // No token: continue as an unauthenticated request.
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);

        try {

            if (SecurityContextHolder.getContext().getAuthentication() == null) {

                // Check token expiration.
                if (jwtUtils.isTokenExpired(token)) {

                    SecurityContextHolder.clearContext();

                    filterChain.doFilter(request, response);
                    return;
                }

                // Only portfolio tokens are accepted.
                String accountType = jwtUtils.extractAccountType(token);

                if (!"ADMIN".equals(accountType)) {

                    SecurityContextHolder.clearContext();

                    filterChain.doFilter(request, response);
                    return;
                }

                authenticateUser(token, request);
            }

        } catch (Exception e) {

            SecurityContextHolder.clearContext();
        }

        filterChain.doFilter(request, response);
    }

    // =====================================
    // PORTFOLIO USER AUTHENTICATION
    // =====================================

    private void authenticateUser(
            String token,
            HttpServletRequest request
    ) {

        // Validate JWT and verify that the user still exists.
        if (!jwtUtils.validation(token)) {
            return;
        }

        Long userId = Long.valueOf(
                jwtUtils.extractUser(token)
        );

        UserDetails userDetails =
                userDetailService.loadUserById(userId);

        if (userDetails == null || !userDetails.isEnabled()) {
            return;
        }

        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities()
                );

        authentication.setDetails(
                new WebAuthenticationDetailsSource()
                        .buildDetails(request)
        );

        SecurityContextHolder.getContext()
                .setAuthentication(authentication);
    }
}
