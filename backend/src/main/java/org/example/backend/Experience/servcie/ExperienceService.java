
package org.example.backend.Experience.servcie;

import org.example.backend.Experience.dto.ExperienceDto;
import org.example.backend.Experience.dto.ExperienceRequest;
import org.example.backend.Experience.entity.Experience;
import org.example.backend.Experience.repo.ExperienceRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.YearMonth;
import java.time.temporal.ChronoUnit;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
@Transactional
public class ExperienceService {

    private final ExperienceRepository experienceRepository;

    private static final DateTimeFormatter PERIOD_FORMATTER =
            DateTimeFormatter.ofPattern("MMM yyyy", Locale.ENGLISH);

    public ExperienceService(ExperienceRepository experienceRepository) {
        this.experienceRepository = experienceRepository;
    }

    // ==========================================
    // PUBLIC: GET ACTIVE EXPERIENCES
    // ==========================================

    @Transactional(readOnly = true)
    public List<ExperienceDto> getPublicExperiences() {

        return experienceRepository
                .findByActiveTrueOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    // ==========================================
    // ADMIN: GET ALL EXPERIENCES
    // ==========================================

    @Transactional(readOnly = true)
    public List<ExperienceDto> getAllExperiences() {

        return experienceRepository
                .findAllByOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    // ==========================================
    // ADMIN: GET EXPERIENCE BY ID
    // ==========================================

    @Transactional(readOnly = true)
    public ExperienceDto getExperienceById(Long id) {

        Experience experience = findExperience(id);

        return convertToDto(experience);
    }

    // ==========================================
    // ADMIN: CREATE EXPERIENCE
    // ==========================================

    public ExperienceDto createExperience(ExperienceRequest request) {

        validateEmploymentPeriod(request);

        Experience experience = new Experience();

        applyRequest(experience, request);

        Experience savedExperience =
                experienceRepository.save(experience);

        return convertToDto(savedExperience);
    }

    // ==========================================
    // ADMIN: UPDATE EXPERIENCE
    // ==========================================

    public ExperienceDto updateExperience(
            Long id,
            ExperienceRequest request
    ) {

        validateEmploymentPeriod(request);

        Experience experience = findExperience(id);

        applyRequest(experience, request);

        Experience updatedExperience =
                experienceRepository.save(experience);

        return convertToDto(updatedExperience);
    }

    // ==========================================
    // ADMIN: DELETE EXPERIENCE
    // ==========================================

    public void deleteExperience(Long id) {

        Experience experience = findExperience(id);

        experienceRepository.delete(experience);
    }

    // ==========================================
    // FIND EXPERIENCE
    // ==========================================

    private Experience findExperience(Long id) {

        return experienceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Experience not found with ID: " + id
                ));
    }

    // ==========================================
    // VALIDATE EMPLOYMENT PERIOD
    // ==========================================

    private void validateEmploymentPeriod(ExperienceRequest request) {

        if (request.startDate() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Employment start date is required"
            );
        }

        boolean isCurrent = Boolean.TRUE.equals(request.current());

        if (isCurrent && request.endDate() != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "End date must be empty for current employment"
            );
        }

        if (!isCurrent && request.endDate() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "End date is required for previous employment"
            );
        }

        if (request.endDate() != null &&
                request.endDate().isBefore(request.startDate())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "End date cannot be before start date"
            );
        }
    }

    // ==========================================
    // APPLY REQUEST DATA
    // ==========================================

    private void applyRequest(
            Experience experience,
            ExperienceRequest request
    ) {

        experience.setRole(clean(request.role()));
        experience.setCompany(clean(request.company()));
        experience.setLocation(clean(request.location()));
        experience.setEmploymentType(clean(request.employmentType()));

        experience.setStartDate(request.startDate());
        experience.setEndDate(request.endDate());

        boolean isCurrent = Boolean.TRUE.equals(request.current());

        experience.setCurrent(isCurrent);

        experience.setStatus(
                clean(request.status()) != null
                        ? clean(request.status())
                        : isCurrent ? "CURRENT" : "COMPLETED"
        );

        experience.setDescription(clean(request.description()));

        experience.setResponsibilities(
                cleanList(request.responsibilities())
        );

        experience.setTechnologies(
                cleanList(request.technologies())
        );

        experience.setDisplayOrder(
                request.displayOrder() != null
                        ? request.displayOrder()
                        : 0
        );

        experience.setActive(
                request.active() != null
                        ? request.active()
                        : true
        );
    }

    // ==========================================
    // CONVERT ENTITY TO DTO
    // ==========================================

    private ExperienceDto convertToDto(Experience experience) {

        YearMonth startDate = experience.getStartDate();

        YearMonth endDate = experience.getEndDate();

        boolean isCurrent = Boolean.TRUE.equals(experience.getCurrent());

        String period = calculatePeriod(
                startDate,
                endDate,
                isCurrent
        );

        String duration = calculateDuration(
                startDate,
                endDate,
                isCurrent
        );

        return new ExperienceDto(

                experience.getId(),

                experience.getRole(),

                experience.getCompany(),

                experience.getLocation(),

                experience.getEmploymentType(),

                startDate,

                endDate,

                isCurrent,

                period,

                duration,

                experience.getStatus(),

                experience.getDescription(),

                experience.getResponsibilities() == null
                        ? new ArrayList<>()
                        : new ArrayList<>(experience.getResponsibilities()),

                experience.getTechnologies() == null
                        ? new ArrayList<>()
                        : new ArrayList<>(experience.getTechnologies()),

                experience.getDisplayOrder(),

                experience.getActive()
        );
    }

    // ==========================================
    // CALCULATE EMPLOYMENT PERIOD
    // ==========================================

    private String calculatePeriod(
            YearMonth startDate,
            YearMonth endDate,
            boolean isCurrent
    ) {

        if (startDate == null) {
            return "";
        }

        String start = startDate.format(PERIOD_FORMATTER);

        String end;

        if (isCurrent) {
            end = "Present";
        } else if (endDate != null) {
            end = endDate.format(PERIOD_FORMATTER);
        } else {
            end = "";
        }

        return start + " - " + end;
    }

    // ==========================================
    // CALCULATE EMPLOYMENT DURATION
    // ==========================================

    private String calculateDuration(
            YearMonth startDate,
            YearMonth endDate,
            boolean isCurrent
    ) {

        if (startDate == null) {
            return "";
        }

        YearMonth calculationEnd = isCurrent
                ? YearMonth.now()
                : endDate;

        if (calculationEnd == null ||
                calculationEnd.isBefore(startDate)) {
            return "";
        }

        long totalMonths = ChronoUnit.MONTHS.between(
                startDate,
                calculationEnd
        ) + 1;

        long years = totalMonths / 12;
        long months = totalMonths % 12;

        List<String> parts = new ArrayList<>();

        if (years > 0) {
            parts.add(years + (years == 1 ? " year" : " years"));
        }

        if (months > 0) {
            parts.add(months + (months == 1 ? " month" : " months"));
        }

        if (parts.isEmpty()) {
            return "1 month";
        }

        return String.join(" ", parts);
    }

    // ==========================================
    // CLEAN STRING
    // ==========================================

    private String clean(String value) {

        if (value == null) {
            return null;
        }

        String cleaned = value.trim();

        return cleaned.isEmpty() ? null : cleaned;
    }

    // ==========================================
    // CLEAN LIST
    // ==========================================

    private List<String> cleanList(List<String> values) {

        if (values == null) {
            return new ArrayList<>();
        }

        return values.stream()
                .filter(value -> value != null && !value.isBlank())
                .map(String::trim)
                .toList();
    }
}
