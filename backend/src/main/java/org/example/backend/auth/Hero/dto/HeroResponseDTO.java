
package org.example.backend.auth.Hero.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class HeroResponseDTO {

    private Long id;

    private String brand;
    private String availability;
    private String eyebrow;

    private String firstName;
    private String lastName;
    private String headingSuffix;

    private String designation;
    private String description;
    private String technologyTags;

    // Buttons

    private String primaryButtonText;
    private String primaryButtonLink;

    private String secondaryButtonText;
    private String secondaryButtonLink;

    // Social Links

    private String github;
    private String linkedin;
    private String email;

    // Profile Card

    private String cardHeading;
    private String cardCaption;
    private String cardName;
    private String cardRole;
    private String cardLogo;
    private String cardFooter;

    private String technologies;
    private String floatingCards;

    // Visibility

    private boolean showAvailability;
    private boolean showEyebrow;
    private boolean showDescription;
    private boolean showTechnologyTags;

    private boolean showPrimaryButton;
    private boolean showSecondaryButton;
    private boolean showSocialLinks;

    private boolean showProfileCard;
    private boolean showFloatingCards;
}
