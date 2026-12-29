
package org.example.backend.Education.dto;

import java.util.ArrayList;
import java.util.List;

public record QualificationRequest(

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

        Boolean active

) {

    public QualificationRequest {
        details = details == null
                ? List.of()
                : details.stream()
                .filter(detail -> detail != null && !detail.isBlank())
                .map(String::trim)
                .toList();
    }
}
