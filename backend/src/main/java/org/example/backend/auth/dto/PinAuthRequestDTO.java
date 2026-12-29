
package org.example.backend.auth.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PinAuthRequestDTO {

    @NotBlank(message = "Phone number is required")
    @Pattern(
            regexp = "^[0-9]{10}$",
            message = "Enter a valid 10-digit phone number"
    )
    private String phone;

    @NotBlank(message = "PIN is required")
    @Pattern(
            regexp = "^[0-9]{4,8}$",
            message = "PIN must contain 4 to 8 digits"
    )
    private String pin;
}
