
package org.example.backend.auth.Hero.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "hero")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Hero {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Identity and Introduction

    private String brand;

    @Column(length = 500)
    private String availability;

    @Column(length = 500)
    private String eyebrow;

    private String firstName;

    private String lastName;

    private String headingSuffix;

    private String designation;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String technologyTags;

    // Hero Buttons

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

    @Column(columnDefinition = "TEXT")
    private String technologies;

    @Column(columnDefinition = "TEXT")
    private String floatingCards;

    // Visibility Settings

    private boolean showAvailability = true;

    private boolean showEyebrow = true;

    private boolean showDescription = true;

    private boolean showTechnologyTags = true;

    private boolean showPrimaryButton = true;

    private boolean showSecondaryButton = true;

    private boolean showSocialLinks = true;

    private boolean showProfileCard = true;

    private boolean showFloatingCards = true;
}
