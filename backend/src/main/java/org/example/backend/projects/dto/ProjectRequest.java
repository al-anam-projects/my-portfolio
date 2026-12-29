
package org.example.backend.projects.dto;

import java.util.List;

public record ProjectRequest(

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
        Boolean active

) {
}
