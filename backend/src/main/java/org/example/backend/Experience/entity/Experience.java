
package org.example.backend.Experience.entity;

import jakarta.persistence.*;

import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "portfolio_experiences")
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String role;

    @Column(nullable = false, length = 200)
    private String company;

    @Column(length = 150)
    private String location;

    @Column(name = "employment_type", length = 100)
    private String employmentType;

    // Employment start month and year
    @Column(name = "start_date", nullable = false)
    private YearMonth startDate;

    // Employment end month and year
    // Null means currently working
    @Column(name = "end_date")
    private YearMonth endDate;

    // True when this is current employment
    @Column(name = "current", nullable = false)
    private Boolean current = false;

    @Column(length = 50)
    private String status;

    // Complete work experience description
    @Column(columnDefinition = "TEXT")
    private String description;

    // ==========================================
    // RESPONSIBILITIES
    // ==========================================

    @ElementCollection
    @CollectionTable(
            name = "portfolio_experience_responsibilities",
            joinColumns = @JoinColumn(name = "experience_id")
    )
    @Column(name = "responsibility", columnDefinition = "TEXT")
    private List<String> responsibilities = new ArrayList<>();

    // ==========================================
    // TECHNOLOGIES
    // ==========================================

    @ElementCollection
    @CollectionTable(
            name = "portfolio_experience_technologies",
            joinColumns = @JoinColumn(name = "experience_id")
    )
    @Column(name = "technology", length = 500)
    private List<String> technologies = new ArrayList<>();

    @Column(name = "display_order")
    private Integer displayOrder = 0;

    @Column(nullable = false)
    private Boolean active = true;

    // ==========================================
    // CONSTRUCTOR
    // ==========================================

    public Experience() {
    }

    // ==========================================
    // GETTERS AND SETTERS
    // ==========================================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getEmploymentType() {
        return employmentType;
    }

    public void setEmploymentType(String employmentType) {
        this.employmentType = employmentType;
    }

    public YearMonth getStartDate() {
        return startDate;
    }

    public void setStartDate(YearMonth startDate) {
        this.startDate = startDate;
    }

    public YearMonth getEndDate() {
        return endDate;
    }

    public void setEndDate(YearMonth endDate) {
        this.endDate = endDate;
    }

    public Boolean getCurrent() {
        return current;
    }

    public void setCurrent(Boolean current) {
        this.current = current;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<String> getResponsibilities() {
        return responsibilities;
    }

    public void setResponsibilities(List<String> responsibilities) {
        this.responsibilities = responsibilities;
    }

    public List<String> getTechnologies() {
        return technologies;
    }

    public void setTechnologies(List<String> technologies) {
        this.technologies = technologies;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }
}
