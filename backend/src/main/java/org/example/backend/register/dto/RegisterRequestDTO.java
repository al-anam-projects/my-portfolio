
package org.example.backend.register.dto;

import jakarta.validation.constraints.*;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequestDTO {

    @NotBlank(message = "Name is mandatory")
    @Size(max = 150, message = "Name cannot exceed 150 characters")
    private String fullName;

    @NotBlank(message = "Email is mandatory")
    @Email(message = "Enter a valid email")
    @Size(max = 150, message = "Email cannot exceed 150 characters")
    private String email;

    @NotBlank(message = "Password is mandatory")
    @Size(
            min = 8,
            max = 100,
            message = "Password must contain 8 to 100 characters"
    )
    private String password;

    @NotBlank(message = "Phone number is mandatory")
    @Pattern(
            regexp = "^[0-9]{10}$",
            message = "Enter a valid 10-digit phone number"
    )
    private String phoneNumber;

    @NotBlank(message = "PIN is mandatory")
    @Pattern(
            regexp = "^[0-9]{4,8}$",
            message = "PIN must contain 4 to 8 digits"
    )
    private String pinNumber;
}
