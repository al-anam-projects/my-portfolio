
package org.example.backend.projects.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "portfolio_projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // =========================================
    // PROJECT INFORMATION
    // =========================================

    @Column(nullable = false, length = 150)
    private String title;

    @Column(length = 150)
    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 50)
    private String icon;

    @Column(length = 50)
    private String theme;

    // =========================================
    // PROJECT LINKS
    // =========================================

    @Column(length = 1000)
    private String github;

    @Column(length = 1000)
    private String demo;

    @Column(length = 1000)
    private String clickMeUrl;

    // =========================================
    // PROJECT STATUS
    // =========================================

    @Column(length = 100)
    private String status;

    @Column(length = 20)
    private String projectNumber;

    @Column(nullable = false)
    private Integer displayOrder = 0;

    @Column(nullable = false)
    private boolean active = true;

    // =========================================
    // MAIN PROJECT IMAGE
    // =========================================

    @Column(columnDefinition = "TEXT")
    private String mainImageUrl;

    @Column(length = 500)
    private String mainImagePublicId;

    // =========================================
    // SUB IMAGE 1
    // =========================================

    @Column(columnDefinition = "TEXT")
    private String subImage1Url;

    @Column(length = 500)
    private String subImage1PublicId;

    // =========================================
    // SUB IMAGE 2
    // =========================================

    @Column(columnDefinition = "TEXT")
    private String subImage2Url;

    @Column(length = 500)
    private String subImage2PublicId;

    // =========================================
    // TECHNOLOGIES
    // =========================================

    @ElementCollection
    @CollectionTable(
            name = "portfolio_project_technologies",
            joinColumns = @JoinColumn(name = "project_id")
    )
    @Column(name = "technology", nullable = false)
    @OrderColumn(name = "technology_order")
    private List<String> technologies = new ArrayList<>();

    // =========================================
    // CONSTRUCTORS
    // =========================================

    public Project() {
    }

    // =========================================
    // ID
    // =========================================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    // =========================================
    // PROJECT INFORMATION
    // =========================================

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public String getTheme() {
        return theme;
    }

    public void setTheme(String theme) {
        this.theme = theme;
    }

    // =========================================
    // PROJECT LINKS
    // =========================================

    public String getGithub() {
        return github;
    }

    public void setGithub(String github) {
        this.github = github;
    }

    public String getDemo() {
        return demo;
    }

    public void setDemo(String demo) {
        this.demo = demo;
    }

    public String getClickMeUrl() {
        return clickMeUrl;
    }

    public void setClickMeUrl(String clickMeUrl) {
        this.clickMeUrl = clickMeUrl;
    }

    // =========================================
    // PROJECT STATUS
    // =========================================

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getProjectNumber() {
        return projectNumber;
    }

    public void setProjectNumber(String projectNumber) {
        this.projectNumber = projectNumber;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    // =========================================
    // MAIN IMAGE
    // =========================================

    public String getMainImageUrl() {
        return mainImageUrl;
    }

    public void setMainImageUrl(String mainImageUrl) {
        this.mainImageUrl = mainImageUrl;
    }

    public String getMainImagePublicId() {
        return mainImagePublicId;
    }

    public void setMainImagePublicId(String mainImagePublicId) {
        this.mainImagePublicId = mainImagePublicId;
    }

    // =========================================
    // SUB IMAGE 1
    // =========================================

    public String getSubImage1Url() {
        return subImage1Url;
    }

    public void setSubImage1Url(String subImage1Url) {
        this.subImage1Url = subImage1Url;
    }

    public String getSubImage1PublicId() {
        return subImage1PublicId;
    }

    public void setSubImage1PublicId(String subImage1PublicId) {
        this.subImage1PublicId = subImage1PublicId;
    }

    // =========================================
    // SUB IMAGE 2
    // =========================================

    public String getSubImage2Url() {
        return subImage2Url;
    }

    public void setSubImage2Url(String subImage2Url) {
        this.subImage2Url = subImage2Url;
    }

    public String getSubImage2PublicId() {
        return subImage2PublicId;
    }

    public void setSubImage2PublicId(String subImage2PublicId) {
        this.subImage2PublicId = subImage2PublicId;
    }

    // =========================================
    // TECHNOLOGIES
    // =========================================

    public List<String> getTechnologies() {
        return technologies;
    }

    public void setTechnologies(List<String> technologies) {
        this.technologies = technologies != null
                ? new ArrayList<>(technologies)
                : new ArrayList<>();
    }
}
