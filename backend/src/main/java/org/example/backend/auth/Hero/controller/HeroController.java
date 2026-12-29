
package org.example.backend.auth.Hero.controller;

import lombok.RequiredArgsConstructor;

import org.example.backend.auth.Hero.Service.HeroService;
import org.example.backend.auth.Hero.dto.HeroRequestDTO;
import org.example.backend.auth.Hero.dto.HeroResponseDTO;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/zaheer-portfolio")
@RequiredArgsConstructor
public class HeroController {

    private final HeroService heroService;

    // =========================================
    // PUBLIC - GET HERO CONTENT
    // =========================================

    @GetMapping("/hero")
    public ResponseEntity<HeroResponseDTO> getPublicHero() {

        return ResponseEntity.ok(heroService.getHero());
    }

    // =========================================
    // ADMIN - GET HERO CONTENT
    // =========================================

    @GetMapping("/admin/hero")
    public ResponseEntity<HeroResponseDTO> getAdminHero() {

        return ResponseEntity.ok(heroService.getHero());
    }

    // =========================================
    // ADMIN - UPDATE HERO CONTENT
    // =========================================

    @PutMapping("/admin/hero")
    public ResponseEntity<HeroResponseDTO> updateHero(
            @RequestBody HeroRequestDTO request
    ) {

        return ResponseEntity.ok(heroService.updateHero(request));
    }
}
