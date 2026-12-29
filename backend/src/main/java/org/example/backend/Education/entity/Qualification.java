
package org.example.backend.Education.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "portfolio_qualifications")
public class Qualification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // EDUCATION or CERTIFICATION
    @Column(nullable = false, length = 30)
    private String type;

    // Common fields for both Education and Certification
    @Column(nullable = false, length = 200)
    private String title;

    @Column(length = 200)
    private String specialization;

    @Column(nullable = false, length = 250)
    private String institution;

    @Column(length = 100)
    private String duration;

    @Column(length = 150)
    private String location;

    @Column(length = 50)
    private String status;

    @Column(length = 30)
    private String grade;

    @Column(columnDefinition = "TEXT")
    private String description;

    // Education: coursework
    // Certification: skills or topics covered
    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(
            name = "portfolio_qualification_details",
            joinColumns = @JoinColumn(name = "qualification_id")
    )
    @OrderColumn(name = "detail_order")
    @Column(name = "detail", nullable = false)
    private List<String> details = new ArrayList<>();

    // Mainly used for certification credentials
    @Column(name = "credential_url", length = 1000)
    private String credentialUrl;

    @Column(name = "credential_id", length = 200)
    private String credentialId;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder = 0;

    @Column(nullable = false)
    private boolean active = true;

    // =========================================
    // CONSTRUCTOR
    // =========================================

    public Qualification() {
    }

    // =========================================
    // GETTERS
    // =========================================

    public Long getId() {
        return id;
    }

    public String getType() {
        return type;
    }

    public String getTitle() {
        return title;
    }

    public String getSpecialization() {
        return specialization;
    }

    public String getInstitution() {
        return institution;
    }

    public String getDuration() {
        return duration;
    }

    public String getLocation() {
        return location;
    }

    public String getStatus() {
        return status;
    }

    public String getGrade() {
        return grade;
    }

    public String getDescription() {
        return description;
    }

    public List<String> getDetails() {
        return details;
    }

    public String getCredentialUrl() {
        return credentialUrl;
    }

    public String getCredentialId() {
        return credentialId;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public boolean isActive() {
        return active;
    }

    // =========================================
    // SETTERS
    // =========================================

    public void setId(Long id) {
        this.id = id;
    }

    public void setType(String type) {
        this.type = type;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setDetails(List<String> details) {
        this.details = details == null
                ? new ArrayList<>()
                : new ArrayList<>(details);
    }

    public void setCredentialUrl(String credentialUrl) {
        this.credentialUrl = credentialUrl;
    }

    public void setCredentialId(String credentialId) {
        this.credentialId = credentialId;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder == null ? 0 : displayOrder;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
