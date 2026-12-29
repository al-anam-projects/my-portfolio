
package org.example.backend.register.controller;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.example.backend.auth.CustomUserDetails;

import org.example.backend.register.dto.AdminPasswordChangeRequestDTO;
import org.example.backend.register.dto.CredentialChangeRequestDTO;
import org.example.backend.register.dto.UserResponseDTO;

import org.example.backend.register.service.RegisterService;

import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/zaheer-portfolio")
@RequiredArgsConstructor
@PreAuthorize("isAuthenticated()")
public class RegisterController {

    private final RegisterService registerService;

    // =====================================
    // GET ALL ACTIVE USERS
    // =====================================

    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {

        return ResponseEntity.ok(
                registerService.getAllUsers()
        );
    }

    // =====================================
    // GET USER BY ID
    // =====================================

    @GetMapping("/{userId}")
    public ResponseEntity<UserResponseDTO> getUserById(
            @PathVariable Long userId
    ) {

        return ResponseEntity.ok(
                registerService.getUserById(userId)
        );
    }

    // =====================================
    // DELETE USER
    // =====================================

    @DeleteMapping("/{userId}")
    public ResponseEntity<String> deleteUser(
            @PathVariable Long userId
    ) {

        registerService.deleteUser(userId);

        return ResponseEntity.ok(
                "User deleted successfully"
        );
    }

    // =====================================
    // CHANGE USER PASSWORD
    // =====================================

    @PutMapping("/{userId}/password")
    public ResponseEntity<String> changeUserPassword(
            @PathVariable Long userId,
            @Valid @RequestBody AdminPasswordChangeRequestDTO requestDTO
    ) {

        registerService.changeUserPassword(
                userId,
                requestDTO
        );

        return ResponseEntity.ok(
                "User password changed successfully"
        );
    }

    // =====================================
    // CHANGE USER PIN
    // =====================================

    @PutMapping("/{userId}/pin")
    public ResponseEntity<String> changeUserPin(
            @PathVariable Long userId,
            @Valid @RequestBody CredentialChangeRequestDTO requestDTO
    ) {

        registerService.changeUserPin(
                userId,
                requestDTO.getNewPin()
        );

        return ResponseEntity.ok(
                "User PIN changed successfully"
        );
    }

    // =====================================
    // CHANGE OWN PASSWORD
    // =====================================

    @PutMapping("/me/password")
    public ResponseEntity<String> changeOwnPassword(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody CredentialChangeRequestDTO requestDTO
    ) {

        registerService.changeOwnPassword(
                userDetails.getId(),
                requestDTO.getOldPassword(),
                requestDTO.getNewPassword()
        );

        return ResponseEntity.ok(
                "Password changed successfully"
        );
    }

    // =====================================
    // CHANGE OWN PIN
    // =====================================

    @PutMapping("/me/pin")
    public ResponseEntity<String> changeOwnPin(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody CredentialChangeRequestDTO requestDTO
    ) {

        registerService.changeOwnPin(
                userDetails.getId(),
                requestDTO.getOldPin(),
                requestDTO.getNewPin()
        );

        return ResponseEntity.ok(
                "PIN changed successfully"
        );
    }
}
