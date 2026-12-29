
package org.example.backend.contact.dto;

public record ContactDetailsDto(

        Long id,
        String email,
        String phone,
        String whatsapp,
        String location,
        String githubUrl,
        String linkedinUrl,
        String professionalFocus,
        Boolean openToOpportunities

) {}
