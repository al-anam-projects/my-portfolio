
package org.example.backend.skills.controller;

import org.example.backend.skills.dto.SkillsDto;
import org.example.backend.skills.service.SkillsService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/zaheer-portfolio")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://127.0.0.1:5173"
})
public class SkillsController {

    private final SkillsService skillsService;

    public SkillsController(SkillsService skillsService) {
        this.skillsService = skillsService;
    }

    // =====================================
    // PUBLIC SKILLS
    // =====================================

    @GetMapping("/skills")
    public ResponseEntity<SkillsDto> getPublicSkills() {

        return ResponseEntity.ok(
                skillsService.getSkills()
        );
    }

    // =====================================
    // ADMIN GET SKILLS
    // =====================================

    @GetMapping("/admin/skills")
    public ResponseEntity<SkillsDto> getAdminSkills() {

        return ResponseEntity.ok(
                skillsService.getSkills()
        );
    }

    // =====================================
    // ADMIN UPDATE SKILLS
    // =====================================

    @PutMapping("/admin/skills")
    public ResponseEntity<SkillsDto> updateSkills(
            @RequestBody SkillsDto request
    ) {

        return ResponseEntity.ok(
                skillsService.updateSkills(request)
        );
    }
}
