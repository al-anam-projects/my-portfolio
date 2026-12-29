
package org.example.backend.about.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.Map;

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

    // Dynamic paragraphs: supports any number of paragraphs
    private List<String> paragraphs;

    private Map<String, Object> careerGoal;

    private List<Map<String, Object>> details;

    private String expertiseEyebrow;
    private String expertiseTitle;

    private List<Map<String, Object>> highlights;

    private String educationEyebrow;
    private String institution;
    private String degree;
    private String educationDuration;
    private String cgpa;
    private String cgpaLabel;
    private String educationIcon;

    private String bottomMessage;

    private boolean showSectionHeader = true;
    private boolean showIntroduction = true;
    private boolean showCareerGoal = true;
    private boolean showPersonalDetails = true;
    private boolean showExpertise = true;
    private boolean showEducation = true;
    private boolean showBottomMessage = true;
}
