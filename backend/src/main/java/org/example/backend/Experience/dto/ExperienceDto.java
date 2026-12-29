
package org.example.backend.Experience.dto;

import java.time.YearMonth;
import java.util.List;

public record ExperienceDto(

        Long id,

        String role,

        String company,

        String location,

        String employmentType,

        YearMonth startDate,

        YearMonth endDate,

        Boolean current,

        String period,

        String duration,

        String status,

        String description,

        List<String> responsibilities,

        List<String> technologies,

        Integer displayOrder,

        Boolean active

) {
}
