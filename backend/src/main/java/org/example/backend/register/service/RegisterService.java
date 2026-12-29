
package org.example.backend.register.service;

import lombok.RequiredArgsConstructor;

import org.example.backend.register.dto.AdminPasswordChangeRequestDTO;
import org.example.backend.register.dto.RegisterRequestDTO;
import org.example.backend.register.dto.UserResponseDTO;
import org.example.backend.register.entity.Users;
import org.example.backend.register.repository.UserRepo;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RegisterService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    // =====================================
    // REGISTER USER
    // =====================================

    @Transactional
    public Users registerUser(RegisterRequestDTO requestDTO) {

        String email = requestDTO.getEmail()
                .trim()
                .toLowerCase();

        String phone = requestDTO.getPhoneNumber().trim();

        if (userRepo.existsByEmailAndDeletedAtIsNull(email)) {
            throw new IllegalArgumentException(
                    "Email already registered"
            );
        }

        if (userRepo.existsByPhoneNumberAndDeletedAtIsNull(phone)) {
            throw new IllegalArgumentException(
                    "Phone number already registered"
            );
        }

        Users user = new Users();

        user.setFullName(requestDTO.getFullName().trim());
        user.setEmail(email);
        user.setPhoneNumber(phone);

        user.setPassword(
                passwordEncoder.encode(requestDTO.getPassword())
        );

        user.setPinNumber(
                passwordEncoder.encode(requestDTO.getPinNumber())
        );

        return userRepo.save(user);
    }

    // =====================================
    // GET ALL ACTIVE USERS
    // =====================================

    @Transactional(readOnly = true)
    public List<UserResponseDTO> getAllUsers() {

        return userRepo.findByDeletedAtIsNull()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // =====================================
    // GET USER BY ID
    // =====================================

    @Transactional(readOnly = true)
    public UserResponseDTO getUserById(Long userId) {

        Users user = getActiveUser(userId);

        return convertToDTO(user);
    }

    // =====================================
    // SOFT DELETE USER
    // =====================================

    @Transactional
    public void deleteUser(Long userId) {

        Users user = getActiveUser(userId);

        user.setDeletedAt(LocalDateTime.now());

        userRepo.save(user);
    }

    // =====================================
    // CHANGE USER PASSWORD
    // =====================================

    @Transactional
    public void changeUserPassword(
            Long userId,
            AdminPasswordChangeRequestDTO requestDTO
    ) {

        Users user = getActiveUser(userId);

        user.setPassword(
                passwordEncoder.encode(requestDTO.getNewPassword())
        );

        userRepo.save(user);
    }

    // =====================================
    // CHANGE USER PIN
    // =====================================

    @Transactional
    public void changeUserPin(
            Long userId,
            String newPin
    ) {

        if (newPin == null || !newPin.matches("^[0-9]{4,8}$")) {
            throw new IllegalArgumentException(
                    "PIN must contain 4 to 8 digits"
            );
        }

        Users user = getActiveUser(userId);

        user.setPinNumber(
                passwordEncoder.encode(newPin)
        );

        userRepo.save(user);
    }

    // =====================================
    // CHANGE OWN PASSWORD
    // =====================================

    @Transactional
    public void changeOwnPassword(
            Long userId,
            String oldPassword,
            String newPassword
    ) {

        Users user = getActiveUser(userId);

        if (oldPassword == null ||
                !passwordEncoder.matches(
                        oldPassword,
                        user.getPassword()
                )) {

            throw new IllegalArgumentException(
                    "Current password is incorrect"
            );
        }

        if (newPassword == null || newPassword.length() < 8) {
            throw new IllegalArgumentException(
                    "New password must contain at least 8 characters"
            );
        }

        user.setPassword(
                passwordEncoder.encode(newPassword)
        );

        userRepo.save(user);
    }

    // =====================================
    // CHANGE OWN PIN
    // =====================================

    @Transactional
    public void changeOwnPin(
            Long userId,
            String oldPin,
            String newPin
    ) {

        Users user = getActiveUser(userId);

        if (oldPin == null ||
                !passwordEncoder.matches(
                        oldPin,
                        user.getPinNumber()
                )) {

            throw new IllegalArgumentException(
                    "Current PIN is incorrect"
            );
        }

        if (newPin == null || !newPin.matches("^[0-9]{4,8}$")) {
            throw new IllegalArgumentException(
                    "New PIN must contain 4 to 8 digits"
            );
        }

        user.setPinNumber(
                passwordEncoder.encode(newPin)
        );

        userRepo.save(user);
    }

    // =====================================
    // FIND ACTIVE USER
    // =====================================

    private Users getActiveUser(Long userId) {

        return userRepo.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found")
                );
    }

    // =====================================
    // ENTITY TO SAFE DTO
    // =====================================

    private UserResponseDTO convertToDTO(Users user) {

        return new UserResponseDTO(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.getCreatedAt()
        );
    }
}
