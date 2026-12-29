
package org.example.backend.projects.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

import org.example.backend.projects.dto.ProjectDto;
import org.example.backend.projects.dto.ProjectRequest;
import org.example.backend.projects.entity.Project;
import org.example.backend.projects.repo.ProjectRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class ProjectService {

    private static final Logger log =
            LoggerFactory.getLogger(ProjectService.class);

    private static final String CLOUDINARY_FOLDER =
            "Zaheer/Portfolio/Projects";

    private static final long MAX_IMAGE_SIZE =
            10 * 1024 * 1024;

    private static final List<String> ALLOWED_IMAGE_TYPES =
            List.of(
                    "image/jpeg",
                    "image/png",
                    "image/webp",
                    "image/gif"
            );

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
    // PUBLIC - GET ACTIVE PROJECTS
    // =========================================

    @Transactional(readOnly = true)
    public List<ProjectDto> getPublicProjects() {

        return projectRepository
                .findByActiveTrueOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    // =========================================
    // PUBLIC - GET PROJECT BY ID
    // =========================================

    @Transactional(readOnly = true)
    public ProjectDto getPublicProject(Long id) {

        Project project = projectRepository.findById(id)
                .filter(Project::isActive)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Project not found"
                        )
                );

        return convertToDto(project);
    }

    // =========================================
    // ADMIN - GET ALL PROJECTS
    // Includes active and inactive projects
    // =========================================

    @Transactional(readOnly = true)
    public List<ProjectDto> getAllProjects() {

        log.info("GET ADMIN PROJECTS: Starting database query");

        List<Project> projects =
                projectRepository
                        .findAllByOrderByDisplayOrderAscIdAsc();

        log.info(
                "GET ADMIN PROJECTS: Found {} projects",
                projects.size()
        );

        List<ProjectDto> result = projects.stream()
                .map(project -> {
                    log.info(
                            "GET ADMIN PROJECTS: Converting project ID {}",
                            project.getId()
                    );

                    return convertToDto(project);
                })
                .toList();

        log.info(
                "GET ADMIN PROJECTS: Successfully returned {} projects",
                result.size()
        );

        return result;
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
                    "Main project image is required"
            );
        }

        List<UploadedImage> uploadedImages =
                new ArrayList<>();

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
                        new IllegalArgumentException(
                                "Project not found"
                        )
                );

        String oldMainPublicId =
                existing.getMainImagePublicId();

        String oldSub1PublicId =
                existing.getSubImage1PublicId();

        String oldSub2PublicId =
                existing.getSubImage2PublicId();

        List<UploadedImage> uploadedImages =
                new ArrayList<>();

        boolean mainChanged =
                mainImage != null && !mainImage.isEmpty();

        boolean sub1Changed =
                subImage1 != null && !subImage1.isEmpty();

        boolean sub2Changed =
                subImage2 != null && !subImage2.isEmpty();

        try {

            applyRequest(existing, request);

            // Replace main image
            if (mainChanged) {

                UploadedImage uploaded = uploadImage(mainImage);

                uploadedImages.add(uploaded);

                existing.setMainImageUrl(uploaded.url());
                existing.setMainImagePublicId(uploaded.publicId());
            }

            // Replace sub image 1
            if (sub1Changed) {

                UploadedImage uploaded = uploadImage(subImage1);

                uploadedImages.add(uploaded);

                existing.setSubImage1Url(uploaded.url());
                existing.setSubImage1PublicId(uploaded.publicId());
            }

            // Replace sub image 2
            if (sub2Changed) {

                UploadedImage uploaded = uploadImage(subImage2);

                uploadedImages.add(uploaded);

                existing.setSubImage2Url(uploaded.url());
                existing.setSubImage2PublicId(uploaded.publicId());
            }

            Project saved = projectRepository.save(existing);

            // Delete old images only after successful commit
            if (mainChanged) {
                deleteAfterCommit(oldMainPublicId);
            }

            if (sub1Changed) {
                deleteAfterCommit(oldSub1PublicId);
            }

            if (sub2Changed) {
                deleteAfterCommit(oldSub2PublicId);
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
                        new IllegalArgumentException(
                                "Project not found"
                        )
                );

        String mainPublicId =
                project.getMainImagePublicId();

        String sub1PublicId =
                project.getSubImage1PublicId();

        String sub2PublicId =
                project.getSubImage2PublicId();

        projectRepository.delete(project);

        deleteAfterCommit(mainPublicId);
        deleteAfterCommit(sub1PublicId);
        deleteAfterCommit(sub2PublicId);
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
                        ? new ArrayList<>(request.technologies())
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
                    "Project details are required"
            );
        }

        if (request.title() == null ||
                request.title().isBlank()) {

            throw new IllegalArgumentException(
                    "Project title is required"
            );
        }

        if (request.title().trim().length() > 150) {
            throw new IllegalArgumentException(
                    "Project title must not exceed 150 characters"
            );
        }

        if (request.category() != null &&
                request.category().length() > 150) {
            throw new IllegalArgumentException(
                    "Project category must not exceed 150 characters"
            );
        }

        if (request.icon() != null &&
                request.icon().length() > 50) {
            throw new IllegalArgumentException(
                    "Project icon must not exceed 50 characters"
            );
        }

        if (request.theme() != null &&
                request.theme().length() > 50) {
            throw new IllegalArgumentException(
                    "Project theme must not exceed 50 characters"
            );
        }

        if (request.projectNumber() != null &&
                request.projectNumber().length() > 20) {
            throw new IllegalArgumentException(
                    "Project number must not exceed 20 characters"
            );
        }

        if (request.displayOrder() != null &&
                request.displayOrder() < 0) {
            throw new IllegalArgumentException(
                    "Display order cannot be negative"
            );
        }

        if (request.technologies() != null &&
                request.technologies().stream()
                        .anyMatch(
                                technology ->
                                        technology == null ||
                                                technology.isBlank()
                        )) {

            throw new IllegalArgumentException(
                    "Technology names cannot be empty"
            );
        }
    }

    // =========================================
    // CLOUDINARY UPLOAD
    // =========================================

    private UploadedImage uploadImage(MultipartFile image) {

        validateImage(image);

        try {

            Map<?, ?> result =
                    cloudinary.uploader().upload(
                            image.getBytes(),
                            ObjectUtils.asMap(
                                    "folder",
                                    CLOUDINARY_FOLDER,
                                    "resource_type",
                                    "image"
                            )
                    );

            Object secureUrl = result.get("secure_url");
            Object publicId = result.get("public_id");

            if (secureUrl == null || publicId == null) {

                throw new IllegalStateException(
                        "Cloudinary did not return image details"
                );
            }

            return new UploadedImage(
                    secureUrl.toString(),
                    publicId.toString()
            );

        } catch (IOException exception) {

            throw new IllegalStateException(
                    "Failed to read project image",
                    exception
            );

        } catch (RuntimeException exception) {

            log.error(
                    "Cloudinary image upload failed",
                    exception
            );

            throw new IllegalStateException(
                    "Failed to upload project image",
                    exception
            );
        }
    }

    // =========================================
    // IMAGE VALIDATION
    // =========================================

    private void validateImage(MultipartFile image) {

        if (image == null || image.isEmpty()) {
            throw new IllegalArgumentException(
                    "Image file is required"
            );
        }

        if (image.getSize() > MAX_IMAGE_SIZE) {
            throw new IllegalArgumentException(
                    "Image size must not exceed 10 MB"
            );
        }

        String contentType = image.getContentType();

        if (contentType == null ||
                !ALLOWED_IMAGE_TYPES.contains(
                        contentType.toLowerCase()
                )) {

            throw new IllegalArgumentException(
                    "Only JPEG, PNG, WEBP and GIF images are allowed"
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
                            "resource_type",
                            "image"
                    )
            );

            log.info(
                    "Cloudinary image deleted: {}",
                    publicId
            );

        } catch (Exception exception) {

            log.error(
                    "Could not delete Cloudinary image: {}",
                    publicId,
                    exception
            );
        }
    }

    // =========================================
    // DELETE AFTER DATABASE COMMIT
    // =========================================

    private void deleteAfterCommit(String publicId) {

        if (publicId == null || publicId.isBlank()) {
            return;
        }

        if (!TransactionSynchronizationManager
                .isSynchronizationActive()) {

            log.warn(
                    "Transaction synchronization unavailable. " +
                            "Skipping Cloudinary deletion for {}",
                    publicId
            );

            return;
        }

        TransactionSynchronizationManager.registerSynchronization(
                new TransactionSynchronization() {

                    @Override
                    public void afterCommit() {

                        deleteCloudinaryImage(publicId);
                    }
                }
        );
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

        List<String> technologies =
                project.getTechnologies() == null
                        ? new ArrayList<>()
                        : new ArrayList<>(project.getTechnologies());

        return new ProjectDto(

                project.getId(),

                project.getTitle(),

                project.getCategory(),

                project.getDescription(),

                technologies,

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
