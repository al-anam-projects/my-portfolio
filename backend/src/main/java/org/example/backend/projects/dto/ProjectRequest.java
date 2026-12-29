
package org.example.backend.projects.dto;

import java.util.List;

public record ProjectRequest(

        // Project information
        String title,
        String category,
        String description,

        // Technologies
        List<String> technologies,

        // Appearance
        String icon,
        String theme,

        // Project links
        String github,
        String demo,
        String clickMeUrl,

        // Status
        String status,
        String projectNumber,
        Integer displayOrder,
        Boolean active

) {
}
