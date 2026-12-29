
package org.example.backend.projects.dto;

import java.util.List;

public record ProjectDto(

        Long id,

        // =========================================
        // PROJECT INFORMATION
        // =========================================

        String title,
        String category,
        String description,

        // =========================================
        // TECHNOLOGIES
        // =========================================

        List<String> technologies,

        // =========================================
        // APPEARANCE
        // =========================================

        String icon,
        String theme,

        // =========================================
        // PROJECT LINKS
        // =========================================

        String github,
        String demo,
        String clickMeUrl,

        // =========================================
        // PROJECT STATUS
        // =========================================

        String status,
        String projectNumber,
        Integer displayOrder,
        boolean active,

        // =========================================
        // MAIN IMAGE
        // =========================================

        String mainImageUrl,

        // =========================================
        // SUB IMAGE 1
        // =========================================

        String subImage1Url,

        // =========================================
        // SUB IMAGE 2
        // =========================================

        String subImage2Url

) {
}
