
package org.example.backend.contact.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public record ContactDetailsRequest(

        @Email(message = "Please enter a valid email address")
        @Size(max = 150)
        String email,

        @Size(max = 30)
        String phone,

        @Size(max = 30)
        String whatsapp,

        @Size(max = 200)
        String location,

        @Size(max = 500)
        String githubUrl,

        @Size(max = 500)
        String linkedinUrl,

        @Size(max = 300)
        String professionalFocus,

        Boolean openToOpportunities

) {}
