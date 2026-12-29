
package org.example.backend.auth;

import org.example.backend.register.entity.Users;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

public class CustomUserDetails implements UserDetails {

    private final Users user;

    public CustomUserDetails(Users user) {
        this.user = user;
    }

    // =====================================
    // AUTHORITIES
    // =====================================

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {

        // No role-based authorization.
        // Authentication is handled through JWT.
        return Collections.singleton(
                new SimpleGrantedAuthority("AUTHENTICATED")
        );
    }

    // =====================================
    // AUTHENTICATION DETAILS
    // =====================================

    @Override
    public String getPassword() {
        return user.getPassword();
    }

    @Override
    public String getUsername() {
        return user.getEmail();
    }

    // =====================================
    // USER INFORMATION
    // =====================================

    public Long getId() {
        return user.getId();
    }

    public String getEmail() {
        return user.getEmail();
    }

    public String getPhoneNumber() {
        return user.getPhoneNumber();
    }

    public String getFullName() {
        return user.getFullName();
    }

    // =====================================
    // ACCOUNT STATUS
    // =====================================

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return user.getDeletedAt() == null;
    }
}
