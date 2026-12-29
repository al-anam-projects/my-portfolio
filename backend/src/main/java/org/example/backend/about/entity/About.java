
package org.example.backend.about.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.List;
import java.util.Map;

@Entity
@Table(name = "about")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class About {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sectionEyebrow;
    private String sectionTitle;
    private String sectionTitleHighlight;

    @Column(columnDefinition = "TEXT")
    private String sectionDescription;

    private String introLabel;
    private String introHeading;
    private String introHeadingSecond;
    private String introHeadingHighlight;

    // JSONB: Array of paragraph strings
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> paragraphs;

    // JSONB: Career goal object
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private Map<String, Object> careerGoal;

    // JSONB: Array of detail objects
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<Map<String, Object>> details;

    private String expertiseEyebrow;
    private String expertiseTitle;

    // JSONB: Array of expertise/highlight objects
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<Map<String, Object>> highlights;

    private String educationEyebrow;
    private String institution;
    private String degree;
    private String educationDuration;
    private String cgpa;
    private String cgpaLabel;
    private String educationIcon;

    @Column(columnDefinition = "TEXT")
    private String bottomMessage;

    private boolean showSectionHeader = true;
    private boolean showIntroduction = true;
    private boolean showCareerGoal = true;
    private boolean showPersonalDetails = true;
    private boolean showExpertise = true;
    private boolean showEducation = true;
    private boolean showBottomMessage = true;
}
