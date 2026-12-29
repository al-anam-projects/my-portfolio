
package org.example.backend.auth.controller;

import lombok.RequiredArgsConstructor;

import org.example.backend.auth.CustomUserDetails;
import org.example.backend.auth.dto.AuthRequestDTO;
import org.example.backend.auth.dto.AuthResponseDTO;
import org.example.backend.auth.util.JwtUtils;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/zaheer-portfolio/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    // =====================================
    // EMAIL + PASSWORD LOGIN
    // =====================================

    @PostMapping("/login")
    public AuthResponseDTO login(
            @RequestBody AuthRequestDTO authRequestDTO
    ) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                authRequestDTO.getUsername(),
                                authRequestDTO.getPassword()
                        )
                );

        CustomUserDetails userDetails =
                (CustomUserDetails) authentication.getPrincipal();

        String token = jwtUtils.generateToken(
                userDetails.getId()
        );

        return new AuthResponseDTO(token);
    }

    // =====================================
    // JWT TEST
    // =====================================

    @PreAuthorize("isAuthenticated()")
    @GetMapping("/test")
    public String test() {

        return "MZH Portfolio JWT authentication is working!";
    }
}
