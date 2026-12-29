
package org.example.backend.skills.entity;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Entity
@Table(name = "portfolio_skills")
public class Skills {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sectionEyebrow;

    private String sectionTitle;

    private String sectionTitleHighlight;

    @Column(columnDefinition = "TEXT")
    private String sectionDescription;

    private String learningJourney;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private JsonNode categories = JsonNodeFactory.instance.arrayNode();

    public Skills() {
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
