
package org.example.backend.Experience.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.AssertTrue;

import java.time.YearMonth;
import java.util.List;

public record ExperienceRequest(

        @NotBlank(message = "Role is required")
        String role,

        @NotBlank(message = "Company is required")
        String company,

        String location,

        String employmentType,

        @NotNull(message = "Start date is required")
        YearMonth startDate,

        YearMonth endDate,

        Boolean current,

        String status,

        String description,

        List<String> responsibilities,

        List<String> technologies,

        Integer displayOrder,

        Boolean active

) {

        @AssertTrue(message = "End date is required for previous employment")
        public boolean isEmploymentPeriodValid() {

                if (startDate == null) {
                        return true;
                }

                boolean isCurrent = Boolean.TRUE.equals(current);

                if (isCurrent && endDate != null) {
                        return false;
                }

                if (!isCurrent && endDate == null) {
                        return false;
                }

                return endDate == null || !endDate.isBefore(startDate);
        }
}
