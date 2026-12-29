
package org.example.backend.contact.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "portfolio_contact_details")
public class ContactDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "email", length = 150)
    private String email;

    @Column(name = "phone", length = 30)
    private String phone;

    @Column(name = "whatsapp", length = 30)
    private String whatsapp;

    @Column(name = "location", length = 200)
    private String location;

    @Column(name = "github_url", length = 500)
    private String githubUrl;

    @Column(name = "linkedin_url", length = 500)
    private String linkedinUrl;

    @Column(name = "professional_focus", length = 300)
    private String professionalFocus;

    @Column(name = "open_to_opportunities", nullable = false)
    private Boolean openToOpportunities = true;

    public ContactDetails() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getWhatsapp() {
        return whatsapp;
    }

    public void setWhatsapp(String whatsapp) {
        this.whatsapp = whatsapp;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getGithubUrl() {
        return githubUrl;
    }

    public void setGithubUrl(String githubUrl) {
        this.githubUrl = githubUrl;
    }

    public String getLinkedinUrl() {
        return linkedinUrl;
    }

    public void setLinkedinUrl(String linkedinUrl) {
        this.linkedinUrl = linkedinUrl;
    }

    public String getProfessionalFocus() {
        return professionalFocus;
    }

    public void setProfessionalFocus(String professionalFocus) {
        this.professionalFocus = professionalFocus;
    }

    public Boolean getOpenToOpportunities() {
        return openToOpportunities;
    }

    public void setOpenToOpportunities(Boolean openToOpportunities) {
        this.openToOpportunities = openToOpportunities;
    }
}
