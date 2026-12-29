
package org.example.backend.about.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import tools.jackson.databind.JsonNode;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AboutRequestDTO {

    private String sectionEyebrow;
    private String sectionTitle;
    private String sectionTitleHighlight;
    private String sectionDescription;

    private String introLabel;
    private String introHeading;
    private String introHeadingSecond;
    private String introHeadingHighlight;

    private JsonNode paragraphs;
    private JsonNode careerGoal;
    private JsonNode details;

    private String expertiseEyebrow;
    private String expertiseTitle;

    private JsonNode highlights;

    private String educationEyebrow;
    private String institution;
    private String degree;
    private String educationDuration;
    private String cgpa;
    private String cgpaLabel;
    private String educationIcon;

    private String bottomMessage;

    private boolean showSectionHeader;
    private boolean showIntroduction;
    private boolean showCareerGoal;
    private boolean showPersonalDetails;
    private boolean showExpertise;
    private boolean showEducation;
    private boolean showBottomMessage;
}
