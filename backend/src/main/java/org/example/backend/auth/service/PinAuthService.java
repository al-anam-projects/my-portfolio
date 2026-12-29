
package org.example.backend.auth.service;

import lombok.RequiredArgsConstructor;

import org.example.backend.auth.dto.PinAuthRequestDTO;
import org.example.backend.register.entity.Users;
import org.example.backend.register.repository.UserRepo;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PinAuthService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    // =====================================
    // PIN AUTHENTICATION
    // =====================================

    public Users authenticateWithPin(
            PinAuthRequestDTO requestDTO
    ) {

        String phone = requestDTO.getPhone().trim();
        String pin = requestDTO.getPin();

        Users user = userRepo
                .findByPhoneNumberAndDeletedAtIsNull(phone)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Invalid phone number or PIN"
                        )
                );

        if (!passwordEncoder.matches(
                pin,
                user.getPinNumber()
        )) {
            throw new IllegalArgumentException(
                    "Invalid phone number or PIN"
            );
        }

        return user;
    }
}
