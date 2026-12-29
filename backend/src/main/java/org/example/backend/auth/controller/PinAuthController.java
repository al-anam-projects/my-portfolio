package org.example.backend.auth.controller;

import lombok.RequiredArgsConstructor;

import org.example.backend.auth.dto.AuthResponseDTO;
import org.example.backend.auth.dto.PinAuthRequestDTO;
import org.example.backend.auth.service.PinAuthService;
import org.example.backend.auth.util.JwtUtils;
import org.example.backend.register.entity.Users;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/zaheer-portfolio/auth")
@RequiredArgsConstructor
public class PinAuthController {

    private final PinAuthService pinAuthService;
    private final JwtUtils jwtUtils;

    // PHONE + PIN LOGIN
    @PostMapping("/pin-auth")
    public ResponseEntity<AuthResponseDTO> loginWithPin(
            @RequestBody PinAuthRequestDTO request
    ) {

        Users user = pinAuthService.authenticateWithPin(request);

        String token = jwtUtils.generateToken(user.getId());

        return ResponseEntity.ok(new AuthResponseDTO(token));
    }
}