
package org.example.backend.projects.dto;

import java.util.List;

public record ProjectDto(

        Long id,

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
        boolean active,

        // Main image
        String mainImageUrl,

        // Sub image 1
        String subImage1Url,

        // Sub image 2
        String subImage2Url

) {
}
