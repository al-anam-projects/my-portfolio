
package org.example.backend.auth.service;

import lombok.RequiredArgsConstructor;

import org.example.backend.auth.CustomUserDetails;
import org.example.backend.register.entity.Users;
import org.example.backend.register.repository.UserRepo;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserDetailService implements UserDetailsService {

    private final UserRepo userRepo;

    // =====================================
    // LOAD USER BY EMAIL OR PHONE
    // =====================================

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        String identifier = username.trim();

        Users user = userRepo
                .findByEmailOrPhoneNumberAndDeletedAtIsNull(
                        identifier,
                        identifier
                )
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "Invalid username or password"
                        )
                );

        return new CustomUserDetails(user);
    }

    // =====================================
    // LOAD USER BY ID
    // =====================================

    public UserDetails loadUserById(Long userId) {

        Users user = userRepo
                .findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found"
                        )
                );

        return new CustomUserDetails(user);
    }
}
