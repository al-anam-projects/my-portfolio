
package org.example.backend.Education.dto;

import java.util.ArrayList;
import java.util.List;

public record QualificationDto(

        Long id,

        String type,

        String title,

        String specialization,

        String institution,

        String duration,

        String location,

        String status,

        String grade,

        String description,

        List<String> details,

        String credentialUrl,

        String credentialId,

        Integer displayOrder,

        boolean active

) {

    public QualificationDto {
        details = details == null
                ? List.of()
                : List.copyOf(details);
    }
}
