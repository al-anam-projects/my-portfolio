
package org.example.backend.Education.service;

import org.example.backend.Education.dto.QualificationDto;
import org.example.backend.Education.dto.QualificationRequest;
import org.example.backend.Education.entity.Qualification;
import org.example.backend.Education.repo.QualificationRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
@Transactional
public class QualificationService {

    private final QualificationRepository repository;

    public QualificationService(QualificationRepository repository) {
        this.repository = repository;
    }

    // =========================================
    // PUBLIC: GET ACTIVE QUALIFICATIONS
    // =========================================

    @Transactional(readOnly = true)
    public List<QualificationDto> getPublicQualifications(String type) {

        String validType = validateType(type);

        List<Qualification> qualifications =
                repository.findByTypeAndActiveTrueOrderByDisplayOrderAscIdAsc(
                        validType
                );

        return qualifications.stream()
                .map(this::convertToDto)
                .toList();
    }

    // =========================================
    // PUBLIC: GET ONE ACTIVE QUALIFICATION
    // =========================================

    @Transactional(readOnly = true)
    public QualificationDto getPublicQualificationById(
            Long id,
            String type
    ) {

        String validType = validateType(type);

        Qualification qualification = repository.findById(id)
                .filter(Qualification::isActive)
                .filter(item -> validType.equals(item.getType()))
                .orElseThrow(() ->
                        new RuntimeException("Qualification not found")
                );

        return convertToDto(qualification);
    }

    // =========================================
    // ADMIN: GET ALL QUALIFICATIONS
    // =========================================

    @Transactional(readOnly = true)
    public List<QualificationDto> getAllQualifications() {

        List<Qualification> qualifications =
                repository.findAllByOrderByDisplayOrderAscIdAsc();

        return qualifications.stream()
                .map(this::convertToDto)
                .toList();
    }

    // =========================================
    // ADMIN: GET QUALIFICATIONS BY TYPE
    // =========================================

    @Transactional(readOnly = true)
    public List<QualificationDto> getQualificationsByType(String type) {

        String validType = validateType(type);

        List<Qualification> qualifications =
                repository.findByTypeOrderByDisplayOrderAscIdAsc(
                        validType
                );

        return qualifications.stream()
                .map(this::convertToDto)
                .toList();
    }

    // =========================================
    // CREATE
    // =========================================

    public QualificationDto createQualification(
            QualificationRequest request
    ) {

        validateRequest(request);

        Qualification qualification = new Qualification();

        applyRequest(qualification, request);

        Qualification saved = repository.save(qualification);

        return convertToDto(saved);
    }

    // =========================================
    // UPDATE
    // =========================================

    public QualificationDto updateQualification(
            Long id,
            QualificationRequest request
    ) {

        validateRequest(request);

        Qualification qualification = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Qualification not found")
                );

        applyRequest(qualification, request);

        Qualification updated = repository.save(qualification);

        return convertToDto(updated);
    }

    // =========================================
    // DELETE
    // =========================================

    public void deleteQualification(Long id) {

        Qualification qualification = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Qualification not found")
                );

        repository.delete(qualification);
    }

    // =========================================
    // APPLY REQUEST
    // =========================================

    private void applyRequest(
            Qualification qualification,
            QualificationRequest request
    ) {

        qualification.setType(validateType(request.type()));

        qualification.setTitle(request.title().trim());

        qualification.setSpecialization(
                clean(request.specialization())
        );

        qualification.setInstitution(
                request.institution().trim()
        );

        qualification.setDuration(
                clean(request.duration())
        );

        qualification.setLocation(
                clean(request.location())
        );

        qualification.setStatus(
                clean(request.status())
        );

        qualification.setGrade(
                clean(request.grade())
        );

        qualification.setDescription(
                clean(request.description())
        );

        List<String> details = request.details() == null
                ? List.of()
                : request.details().stream()
                .filter(item -> item != null && !item.isBlank())
                .map(String::trim)
                .toList();

        qualification.setDetails(details);

        qualification.setCredentialUrl(
                clean(request.credentialUrl())
        );

        qualification.setCredentialId(
                clean(request.credentialId())
        );

        qualification.setDisplayOrder(
                request.displayOrder() == null
                        ? 0
                        : request.displayOrder()
        );

        qualification.setActive(
                request.active() == null || request.active()
        );
    }

    // =========================================
    // VALIDATE REQUEST
    // =========================================

    private void validateRequest(QualificationRequest request) {

        if (request == null) {
            throw new IllegalArgumentException(
                    "Qualification request is required"
            );
        }

        validateType(request.type());

        if (request.title() == null || request.title().isBlank()) {
            throw new IllegalArgumentException(
                    "Title is required"
            );
        }

        if (request.institution() == null
                || request.institution().isBlank()) {
            throw new IllegalArgumentException(
                    "Institution is required"
            );
        }

        if (request.title().length() > 200
                || request.institution().length() > 250) {
            throw new IllegalArgumentException(
                    "Title or institution is too long"
            );
        }

        if (request.specialization() != null
                && request.specialization().length() > 200) {
            throw new IllegalArgumentException(
                    "Specialization is too long"
            );
        }

        if (request.duration() != null
                && request.duration().length() > 100) {
            throw new IllegalArgumentException(
                    "Duration is too long"
            );
        }

        if (request.location() != null
                && request.location().length() > 150) {
            throw new IllegalArgumentException(
                    "Location is too long"
            );
        }

        if (request.status() != null
                && request.status().length() > 50) {
            throw new IllegalArgumentException(
                    "Status is too long"
            );
        }

        if (request.grade() != null
                && request.grade().length() > 30) {
            throw new IllegalArgumentException(
                    "Grade is too long"
            );
        }

        if (request.credentialUrl() != null
                && request.credentialUrl().length() > 1000) {
            throw new IllegalArgumentException(
                    "Credential URL is too long"
            );
        }

        if (request.credentialId() != null
                && request.credentialId().length() > 200) {
            throw new IllegalArgumentException(
                    "Credential ID is too long"
            );
        }

        if (request.details() != null
                && request.details().stream()
                .anyMatch(item -> item != null && item.length() > 1000)) {
            throw new IllegalArgumentException(
                    "Qualification detail is too long"
            );
        }
    }

    // =========================================
    // VALIDATE TYPE
    // =========================================

    private String validateType(String type) {

        if (type == null || type.isBlank()) {
            throw new IllegalArgumentException(
                    "Qualification type is required"
            );
        }

        String validType = type.trim().toUpperCase(Locale.ROOT);

        if (!validType.equals("EDUCATION")
                && !validType.equals("CERTIFICATION")) {

            throw new IllegalArgumentException(
                    "Type must be EDUCATION or CERTIFICATION"
            );
        }

        return validType;
    }

    // =========================================
    // CLEAN STRING
    // =========================================

    private String clean(String value) {

        return value == null || value.isBlank()
                ? null
                : value.trim();
    }

    // =========================================
    // ENTITY TO DTO
    // =========================================

    private QualificationDto convertToDto(
            Qualification qualification
    ) {

        // Copy lazy-loaded collection while transaction is open.
        List<String> details = qualification.getDetails() == null
                ? List.of()
                : new ArrayList<>(qualification.getDetails());

        return new QualificationDto(
                qualification.getId(),
                qualification.getType(),
                qualification.getTitle(),
                qualification.getSpecialization(),
                qualification.getInstitution(),
                qualification.getDuration(),
                qualification.getLocation(),
                qualification.getStatus(),
                qualification.getGrade(),
                qualification.getDescription(),
                details,
                qualification.getCredentialUrl(),
                qualification.getCredentialId(),
                qualification.getDisplayOrder(),
                qualification.isActive()
        );
    }
}
