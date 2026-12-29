package org.example.backend.skills.dto;

import tools.jackson.databind.JsonNode;

public class SkillsDto {

    private Long id;

    private String sectionEyebrow;

    private String sectionTitle;

    private String sectionTitleHighlight;

    private String sectionDescription;

    private String learningJourney;

    private JsonNode categories;

    public SkillsDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSectionEyebrow() {
        return sectionEyebrow;
    }

    public void setSectionEyebrow(String sectionEyebrow) {
        this.sectionEyebrow = sectionEyebrow;
    }

    public String getSectionTitle() {
        return sectionTitle;
    }

    public void setSectionTitle(String sectionTitle) {
        this.sectionTitle = sectionTitle;
    }

    public String getSectionTitleHighlight() {
        return sectionTitleHighlight;
    }

    public void setSectionTitleHighlight(String sectionTitleHighlight) {
        this.sectionTitleHighlight = sectionTitleHighlight;
    }

    public String getSectionDescription() {
        return sectionDescription;
    }

    public void setSectionDescription(String sectionDescription) {
        this.sectionDescription = sectionDescription;
    }

    public String getLearningJourney() {
        return learningJourney;
    }

    public void setLearningJourney(String learningJourney) {
        this.learningJourney = learningJourney;
    }

    public JsonNode getCategories() {
        return categories;
    }

    public void setCategories(JsonNode categories) {
        this.categories = categories;
    }
}