
package org.example.backend.Education.controller;

import org.example.backend.Education.dto.QualificationDto;
import org.example.backend.Education.dto.QualificationRequest;
import org.example.backend.Education.service.QualificationService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/zaheer-portfolio")
public class QualificationController {

    private final QualificationService service;

    public QualificationController(QualificationService service) {
        this.service = service;
    }

    // =========================================
    // PUBLIC: GET QUALIFICATIONS BY TYPE
    // =========================================

    @GetMapping("/qualifications")
    public ResponseEntity<List<QualificationDto>> getPublicQualifications(
            @RequestParam String type
    ) {

        return ResponseEntity.ok(
                service.getPublicQualifications(type)
        );
    }

    // =========================================
    // PUBLIC: GET ONE QUALIFICATION
    // =========================================

    @GetMapping("/qualifications/{id}")
    public ResponseEntity<QualificationDto> getPublicQualificationById(
            @PathVariable Long id,
            @RequestParam String type
    ) {

        return ResponseEntity.ok(
                service.getPublicQualificationById(id, type)
        );
    }

    // =========================================
    // ADMIN: GET ALL QUALIFICATIONS
    // =========================================

    @GetMapping("/admin/qualifications")
    public ResponseEntity<List<QualificationDto>> getAllQualifications() {

        return ResponseEntity.ok(
                service.getAllQualifications()
        );
    }

    // =========================================
    // ADMIN: GET QUALIFICATIONS BY TYPE
    // =========================================

    @GetMapping("/admin/qualifications/type/{type}")
    public ResponseEntity<List<QualificationDto>> getQualificationsByType(
            @PathVariable String type
    ) {

        return ResponseEntity.ok(
                service.getQualificationsByType(type)
        );
    }

    // =========================================
    // ADMIN: CREATE
    // =========================================

    @PostMapping("/admin/qualifications")
    public ResponseEntity<QualificationDto> createQualification(
            @RequestBody QualificationRequest request
    ) {

        QualificationDto created =
                service.createQualification(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(created);
    }

    // =========================================
    // ADMIN: UPDATE
    // =========================================

    @PutMapping("/admin/qualifications/{id}")
    public ResponseEntity<QualificationDto> updateQualification(
            @PathVariable Long id,
            @RequestBody QualificationRequest request
    ) {

        return ResponseEntity.ok(
                service.updateQualification(id, request)
        );
    }

    // =========================================
    // ADMIN: DELETE
    // =========================================

    @DeleteMapping("/admin/qualifications/{id}")
    public ResponseEntity<Void> deleteQualification(
            @PathVariable Long id
    ) {

        service.deleteQualification(id);

        return ResponseEntity.noContent().build();
    }
}
