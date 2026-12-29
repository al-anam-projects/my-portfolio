
package org.example.backend.projects.controller;

import org.example.backend.projects.dto.ProjectDto;
import org.example.backend.projects.dto.ProjectRequest;
import org.example.backend.projects.service.ProjectService;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/zaheer-portfolio")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    // =========================================
    // PUBLIC - GET ALL ACTIVE PROJECTS
    // =========================================

    @GetMapping("/projects")
    public ResponseEntity<List<ProjectDto>> getPublicProjects() {

        List<ProjectDto> projects =
                projectService.getPublicProjects();

        return ResponseEntity.ok(projects);
    }

    // =========================================
    // PUBLIC - GET PROJECT BY ID
    // =========================================

    @GetMapping("/projects/{id}")
    public ResponseEntity<ProjectDto> getPublicProject(
            @PathVariable Long id
    ) {

        if (id == null || id <= 0) {
            throw new IllegalArgumentException(
                    "Invalid project ID"
            );
        }

        ProjectDto project =
                projectService.getPublicProject(id);

        return ResponseEntity.ok(project);
    }

    // =========================================
    // ADMIN - GET ALL PROJECTS
    // =========================================

    @GetMapping("/admin/projects")
    public ResponseEntity<List<ProjectDto>> getAllProjects() {

        List<ProjectDto> projects =
                projectService.getAllProjects();

        return ResponseEntity.ok(projects);
    }

    // =========================================
    // ADMIN - CREATE PROJECT
    // =========================================

    @PostMapping(
            value = "/admin/projects",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ProjectDto> createProject(

            @RequestPart("project")
            ProjectRequest request,

            @RequestPart("mainImage")
            MultipartFile mainImage,

            @RequestPart(value = "subImage1", required = false)
            MultipartFile subImage1,

            @RequestPart(value = "subImage2", required = false)
            MultipartFile subImage2

    ) {

        ProjectDto createdProject =
                projectService.createProject(
                        request,
                        mainImage,
                        subImage1,
                        subImage2
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdProject);
    }

    // =========================================
    // ADMIN - UPDATE PROJECT
    // =========================================

    @PutMapping(
            value = "/admin/projects/{id}",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ProjectDto> updateProject(

            @PathVariable Long id,

            @RequestPart("project")
            ProjectRequest request,

            @RequestPart(value = "mainImage", required = false)
            MultipartFile mainImage,

            @RequestPart(value = "subImage1", required = false)
            MultipartFile subImage1,

            @RequestPart(value = "subImage2", required = false)
            MultipartFile subImage2

    ) {

        if (id == null || id <= 0) {
            throw new IllegalArgumentException(
                    "Invalid project ID"
            );
        }

        ProjectDto updatedProject =
                projectService.updateProject(
                        id,
                        request,
                        mainImage,
                        subImage1,
                        subImage2
                );

        return ResponseEntity.ok(updatedProject);
    }

    // =========================================
    // ADMIN - DELETE PROJECT
    // =========================================

    @DeleteMapping("/admin/projects/{id}")
    public ResponseEntity<Void> deleteProject(
            @PathVariable Long id
    ) {

        if (id == null || id <= 0) {
            throw new IllegalArgumentException(
                    "Invalid project ID"
            );
        }

        projectService.deleteProject(id);

        return ResponseEntity.noContent().build();
    }
}
