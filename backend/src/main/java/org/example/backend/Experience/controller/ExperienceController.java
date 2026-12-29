
package org.example.backend.Experience.controller;

import jakarta.validation.Valid;


import org.example.backend.Experience.dto.ExperienceDto;
import org.example.backend.Experience.dto.ExperienceRequest;
import org.example.backend.Experience.servcie.ExperienceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/zaheer-portfolio")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://127.0.0.1:5173"
})
public class ExperienceController {

    private final ExperienceService experienceService;

    public ExperienceController(ExperienceService experienceService) {
        this.experienceService = experienceService;
    }

    // ==========================================
    // PUBLIC: GET ACTIVE EXPERIENCES
    // ==========================================

    @GetMapping("/experiences")
    public ResponseEntity<List<ExperienceDto>> getPublicExperiences() {

        return ResponseEntity.ok(
                experienceService.getPublicExperiences()
        );
    }

    // ==========================================
    // ADMIN: GET ALL EXPERIENCES
    // ==========================================

    @GetMapping("/admin/experiences")
    public ResponseEntity<List<ExperienceDto>> getAllExperiences() {

        return ResponseEntity.ok(
                experienceService.getAllExperiences()
        );
    }

    // ==========================================
    // ADMIN: GET EXPERIENCE BY ID
    // ==========================================

    @GetMapping("/admin/experiences/{id}")
    public ResponseEntity<ExperienceDto> getExperienceById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                experienceService.getExperienceById(id)
        );
    }

    // ==========================================
    // ADMIN: CREATE EXPERIENCE
    // ==========================================

    @PostMapping("/admin/experiences")
    public ResponseEntity<ExperienceDto> createExperience(
            @Valid @RequestBody ExperienceRequest request
    ) {

        ExperienceDto created =
                experienceService.createExperience(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(created);
    }

    // ==========================================
    // ADMIN: UPDATE EXPERIENCE
    // ==========================================

    @PutMapping("/admin/experiences/{id}")
    public ResponseEntity<ExperienceDto> updateExperience(
            @PathVariable Long id,
            @Valid @RequestBody ExperienceRequest request
    ) {

        return ResponseEntity.ok(
                experienceService.updateExperience(id, request)
        );
    }

    // ==========================================
    // ADMIN: DELETE EXPERIENCE
    // ==========================================

    @DeleteMapping("/admin/experiences/{id}")
    public ResponseEntity<Void> deleteExperience(
            @PathVariable Long id
    ) {

        experienceService.deleteExperience(id);

        return ResponseEntity.noContent().build();
    }
}
