
package org.example.backend.about.controller;

import lombok.RequiredArgsConstructor;
import org.example.backend.about.dto.AboutRequestDTO;
import org.example.backend.about.dto.AboutResponseDTO;
import org.example.backend.about.service.AboutService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/zaheer-portfolio")
@RequiredArgsConstructor
public class AboutController {

    private final AboutService aboutService;

    // =========================================
    // PUBLIC - GET ABOUT
    // =========================================

    @GetMapping("/about")
    public ResponseEntity<AboutResponseDTO> getPublicAbout() {

        return ResponseEntity.ok(
                aboutService.getAbout()
        );
    }

    // =========================================
    // ADMIN - GET ABOUT
    // =========================================

    @GetMapping("/admin/about")
    public ResponseEntity<AboutResponseDTO> getAdminAbout() {

        return ResponseEntity.ok(
                aboutService.getAbout()
        );
    }

    // =========================================
    // ADMIN - UPDATE ABOUT
    // =========================================

    @PutMapping("/admin/about")
    public ResponseEntity<AboutResponseDTO> updateAbout(
            @RequestBody AboutRequestDTO request
    ) {

        return ResponseEntity.ok(
                aboutService.updateAbout(request)
        );
    }
}
