
package org.example.backend.projects.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

import org.example.backend.projects.dto.ProjectDto;
import org.example.backend.projects.dto.ProjectRequest;
import org.example.backend.projects.entity.Project;
import org.example.backend.projects.repo.ProjectRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class ProjectService {

    private static final String CLOUDINARY_FOLDER =
            "Zaheer/Portfolio/Projects";

    private final ProjectRepository projectRepository;
    private final Cloudinary cloudinary;

    public ProjectService(
            ProjectRepository projectRepository,
            Cloudinary cloudinary
    ) {
        this.projectRepository = projectRepository;
        this.cloudinary = cloudinary;
    }

    // =========================================
    // PUBLIC PROJECTS
    // =========================================

    @Transactional(readOnly = true)
    public List<ProjectDto> getPublicProjects() {

        return projectRepository
                .findByActiveTrueOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public ProjectDto getPublicProject(Long id) {

        Project project = projectRepository.findById(id)
                .filter(Project::isActive)
                .orElseThrow(() ->
                        new RuntimeException("Project not found"));

        return convertToDto(project);
    }

    // =========================================
    // ADMIN PROJECTS
    // =========================================

    @Transactional(readOnly = true)
    public List<ProjectDto> getAllProjects() {

        return projectRepository
                .findAllByOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    // =========================================
    // CREATE PROJECT
    // =========================================

    @Transactional
    public ProjectDto createProject(
            ProjectRequest request,
            MultipartFile mainImage,
            MultipartFile subImage1,
            MultipartFile subImage2
    ) {

        validateRequest(request);

        if (mainImage == null || mainImage.isEmpty()) {
            throw new IllegalArgumentException(
                    "Main project image is required");
        }

        List<UploadedImage> uploadedImages = new ArrayList<>();

        try {

            Project project = new Project();

            applyRequest(project, request);

            // Main image - required
            UploadedImage main = uploadImage(mainImage);
            uploadedImages.add(main);

            project.setMainImageUrl(main.url());
            project.setMainImagePublicId(main.publicId());

            // Sub image 1 - optional
            if (subImage1 != null && !subImage1.isEmpty()) {

                UploadedImage sub1 = uploadImage(subImage1);
                uploadedImages.add(sub1);

                project.setSubImage1Url(sub1.url());
                project.setSubImage1PublicId(sub1.publicId());
            }

            // Sub image 2 - optional
            if (subImage2 != null && !subImage2.isEmpty()) {

                UploadedImage sub2 = uploadImage(subImage2);
                uploadedImages.add(sub2);

                project.setSubImage2Url(sub2.url());
                project.setSubImage2PublicId(sub2.publicId());
            }

            Project saved = projectRepository.save(project);

            return convertToDto(saved);

        } catch (RuntimeException exception) {

            deleteUploadedImages(uploadedImages);

            throw exception;
        }
    }

    // =========================================
    // UPDATE PROJECT
    // =========================================

    @Transactional
    public ProjectDto updateProject(
            Long id,
            ProjectRequest request,
            MultipartFile mainImage,
            MultipartFile subImage1,
            MultipartFile subImage2
    ) {

        validateRequest(request);

        Project existing = projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Project not found"));

        String oldMainPublicId = existing.getMainImagePublicId();
        String oldSub1PublicId = existing.getSubImage1PublicId();
        String oldSub2PublicId = existing.getSubImage2PublicId();

        List<UploadedImage> uploadedImages = new ArrayList<>();

        boolean mainChanged =
                mainImage != null && !mainImage.isEmpty();

        boolean sub1Changed =
                subImage1 != null && !subImage1.isEmpty();

        boolean sub2Changed =
                subImage2 != null && !subImage2.isEmpty();

        try {

            applyRequest(existing, request);

            // Replace main image independently
            if (mainChanged) {

                UploadedImage uploaded = uploadImage(mainImage);
                uploadedImages.add(uploaded);

                existing.setMainImageUrl(uploaded.url());
                existing.setMainImagePublicId(uploaded.publicId());
            }

            // Replace sub image 1 independently
            if (sub1Changed) {

                UploadedImage uploaded = uploadImage(subImage1);
                uploadedImages.add(uploaded);

                existing.setSubImage1Url(uploaded.url());
                existing.setSubImage1PublicId(uploaded.publicId());
            }

            // Replace sub image 2 independently
            if (sub2Changed) {

                UploadedImage uploaded = uploadImage(subImage2);
                uploadedImages.add(uploaded);

                existing.setSubImage2Url(uploaded.url());
                existing.setSubImage2PublicId(uploaded.publicId());
            }

            Project saved = projectRepository.save(existing);

            // Delete previous images after successful save
            if (mainChanged) {
                deleteCloudinaryImage(oldMainPublicId);
            }

            if (sub1Changed) {
                deleteCloudinaryImage(oldSub1PublicId);
            }

            if (sub2Changed) {
                deleteCloudinaryImage(oldSub2PublicId);
            }

            return convertToDto(saved);

        } catch (RuntimeException exception) {

            deleteUploadedImages(uploadedImages);

            throw exception;
        }
    }

    // =========================================
    // DELETE PROJECT
    // =========================================

    @Transactional
    public void deleteProject(Long id) {

        Project project = projectRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Project not found"));

        String mainPublicId = project.getMainImagePublicId();
        String sub1PublicId = project.getSubImage1PublicId();
        String sub2PublicId = project.getSubImage2PublicId();

        projectRepository.delete(project);

        deleteCloudinaryImage(mainPublicId);
        deleteCloudinaryImage(sub1PublicId);
        deleteCloudinaryImage(sub2PublicId);
    }

    // =========================================
    // APPLY REQUEST
    // =========================================

    private void applyRequest(
            Project project,
            ProjectRequest request
    ) {

        project.setTitle(request.title().trim());
        project.setCategory(request.category());
        project.setDescription(request.description());

        project.setTechnologies(
                request.technologies() != null
                        ? request.technologies()
                        : new ArrayList<>()
        );

        project.setIcon(request.icon());
        project.setTheme(request.theme());

        project.setGithub(request.github());
        project.setDemo(request.demo());
        project.setClickMeUrl(request.clickMeUrl());

        project.setStatus(request.status());
        project.setProjectNumber(request.projectNumber());

        project.setDisplayOrder(
                request.displayOrder() != null
                        ? request.displayOrder()
                        : 0
        );

        project.setActive(
                request.active() == null || request.active()
        );
    }

    // =========================================
    // VALIDATION
    // =========================================

    private void validateRequest(ProjectRequest request) {

        if (request == null) {
            throw new IllegalArgumentException(
                    "Project details are required");
        }

        if (request.title() == null ||
                request.title().isBlank()) {

            throw new IllegalArgumentException(
                    "Project title is required");
        }

        if (request.title().length() > 150) {
            throw new IllegalArgumentException(
                    "Project title is too long");
        }
    }

    // =========================================
    // CLOUDINARY UPLOAD
    // =========================================

    private UploadedImage uploadImage(MultipartFile image) {

        try {

            String contentType = image.getContentType();

            if (contentType == null ||
                    !contentType.toLowerCase().startsWith("image/")) {

                throw new IllegalArgumentException(
                        "Only image files are allowed");
            }

            Map<?, ?> result = cloudinary.uploader().upload(
                    image.getBytes(),
                    ObjectUtils.asMap(
                            "folder", CLOUDINARY_FOLDER,
                            "resource_type", "image"
                    )
            );

            String url = result.get("secure_url").toString();
            String publicId = result.get("public_id").toString();

            return new UploadedImage(url, publicId);

        } catch (IOException exception) {

            throw new RuntimeException(
                    "Failed to upload project image",
                    exception
            );
        }
    }

    // =========================================
    // CLOUDINARY DELETE
    // =========================================

    private void deleteCloudinaryImage(String publicId) {

        if (publicId == null || publicId.isBlank()) {
            return;
        }

        try {

            cloudinary.uploader().destroy(
                    publicId,
                    ObjectUtils.asMap(
                            "resource_type", "image"
                    )
            );

        } catch (Exception exception) {

            System.err.println(
                    "Could not delete Cloudinary image: " + publicId);

            exception.printStackTrace();
        }
    }

    // =========================================
    // CLEANUP NEW UPLOADS
    // =========================================

    private void deleteUploadedImages(
            List<UploadedImage> uploadedImages
    ) {

        for (UploadedImage image : uploadedImages) {
            deleteCloudinaryImage(image.publicId());
        }
    }

    // =========================================
    // ENTITY TO DTO
    // =========================================

    private ProjectDto convertToDto(Project project) {

        return new ProjectDto(
                project.getId(),
                project.getTitle(),
                project.getCategory(),
                project.getDescription(),
                project.getTechnologies(),
                project.getIcon(),
                project.getTheme(),
                project.getGithub(),
                project.getDemo(),
                project.getClickMeUrl(),
                project.getStatus(),
                project.getProjectNumber(),
                project.getDisplayOrder(),
                project.isActive(),
                project.getMainImageUrl(),
                project.getSubImage1Url(),
                project.getSubImage2Url()
        );
    }

    // =========================================
    // UPLOADED IMAGE RECORD
    // =========================================

    private record UploadedImage(
            String url,
            String publicId
    ) {
    }
}
