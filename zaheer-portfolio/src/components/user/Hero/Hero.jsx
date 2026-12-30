
import { useEffect, useState } from "react";

import { getPublicHero } from "../../../services/heroService";
import styles from "./Hero.module.css";

// =========================================
// RESUME CONFIGURATION
// =========================================

const RESUME_URL = "/mohammed_zaheer_hussain_resume.pdf";
const RESUME_FILENAME = "Mohammed_Zaheer_Hussain_Resume.pdf";

// =========================================
// DEFAULT HERO DATA
// =========================================

const defaultData = {
    brand: "MZH",
    availability: "Open to Software Developer Opportunities",
    eyebrow: "HELLO, WELCOME TO MY PORTFOLIO",

    firstName: "Mohammed",
    lastName: "Zaheer Hussain",
    headingSuffix: ".",

    designation: "Software Developer & AI Engineer",

    description:
        "I am a B.Tech graduate in Artificial Intelligence and Data Science, passionate about building modern software applications and intelligent AI-powered solutions.\n\nWorking with Java, Spring Boot, React and Generative AI, I enjoy transforming ideas into practical technology solutions.",

    technologyTags: "Java, Spring Boot, React, AI / ML",

    primaryButtonText: "Explore My Projects",
    primaryButtonLink: "#projects",

    secondaryButtonText: "Download Resume",
    secondaryButtonLink: RESUME_URL,

    github: "https://github.com/YOUR_USERNAME",
    linkedin: "https://www.linkedin.com/in/YOUR_USERNAME/",
    email: "YOUR_EMAIL@example.com",

    cardHeading: "PERSONAL PROFILE",
    cardCaption: "DEVELOPER PROFILE",
    cardFooter: "Continuously Building & Learning",

    technologies: `Java | Primary Language | ☕
Spring Boot | Backend Development | ⌘
React.js | Frontend Development | ⚛
Generative AI | AI Engineering | ✦`,

    floatingCards: `Java | Backend | ☕
AI & ML | Intelligence | ✦
React | Frontend | ⚛`,

    showAvailability: true,
    showEyebrow: true,
    showDescription: true,
    showTechnologyTags: true,
    showPrimaryButton: true,
    showSecondaryButton: true,
    showSocialLinks: true,
    showProfileCard: true,
    showFloatingCards: true,
};

// =========================================
// HELPER FUNCTIONS
// =========================================

const parseItems = (value) => {
    if (!value) return [];

    return value
        .split("\n")
        .map((line) => {
            const [name, category, icon] = line
                .split("|")
                .map((item) => item.trim());

            return {
                name,
                category,
                icon,
            };
        })
        .filter((item) => item.name);
};

// =========================================
// HERO COMPONENT
// =========================================

function Hero() {
    const [heroData, setHeroData] = useState(defaultData);

    // =====================================
    // FETCH HERO DATA
    // =====================================

    useEffect(() => {
        let isMounted = true;

        const fetchHero = async () => {
            try {
                const response = await getPublicHero();

                if (!isMounted || !response) return;

                setHeroData({
                    ...defaultData,
                    ...response,
                });
            } catch (error) {
                console.error(
                    "Unable to load Hero API. Using default content.",
                    error
                );
            }
        };

        fetchHero();

        return () => {
            isMounted = false;
        };
    }, []);

    // =====================================
    // DYNAMIC DATA
    // =====================================

    const technologies = parseItems(heroData.technologies);

    const floatingCards = parseItems(heroData.floatingCards);

    const technologyTags = heroData.technologyTags
        ? heroData.technologyTags
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
        : [];

    const descriptionParagraphs = heroData.description
        ? heroData.description.split("\n").filter(Boolean)
        : [];

    // =====================================
    // RENDER
    // =====================================

    return (
        <section id="home" className={styles.hero}>

            {/* BACKGROUND EFFECTS */}

            <div className={styles.backgroundGrid}></div>
            <div className={styles.glowOne}></div>
            <div className={styles.glowTwo}></div>

            <div className={styles.container}>

                {/* LEFT CONTENT */}

                <div className={styles.content}>

                    {/* AVAILABILITY */}

                    {heroData.showAvailability && (
                        <div className={styles.availability}>
                            <span className={styles.statusDot}></span>
                            <span>{heroData.availability}</span>
                        </div>
                    )}

                    {/* EYEBROW */}

                    {heroData.showEyebrow && (
                        <p className={styles.eyebrow}>
                            {heroData.eyebrow}
                        </p>
                    )}

                    {/* NAME */}

                    <h1 className={styles.heading}>
                        {heroData.firstName}

                        <br />

                        <span className={styles.nameHighlight}>
                            {heroData.lastName}
                        </span>

                        <span className={styles.headingDot}>
                            {heroData.headingSuffix}
                        </span>
                    </h1>

                    {/* DESIGNATION */}

                    <div className={styles.roleWrapper}>
                        <span className={styles.roleLine}></span>

                        <h2 className={styles.role}>
                            {heroData.designation}
                        </h2>
                    </div>

                    {/* DESCRIPTION */}

                    {heroData.showDescription && (
                        <p className={styles.description}>
                            {descriptionParagraphs.map((paragraph, index) => (
                                <span key={index}>
                                    {paragraph}

                                    {index !== descriptionParagraphs.length - 1 && (
                                        <>
                                            <br />
                                            <br />
                                        </>
                                    )}
                                </span>
                            ))}
                        </p>
                    )}

                    {/* TECHNOLOGY TAGS */}

                    {heroData.showTechnologyTags && (
                        <div className={styles.expertise}>
                            {technologyTags.map((technology, index) => (
                                <span key={index}>
                                    {technology}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* ACTION BUTTONS */}

                    <div className={styles.actions}>

                        {/* PRIMARY BUTTON */}

                        {heroData.showPrimaryButton && (
                            <a
                                href={heroData.primaryButtonLink}
                                className={styles.primaryButton}
                            >
                                {heroData.primaryButtonText}
                            </a>
                        )}

                        {/* RESUME DOWNLOAD BUTTON */}

                        {heroData.showSecondaryButton && (
                            <a
                                href={RESUME_URL}
                                download={RESUME_FILENAME}
                                className={styles.secondaryButton}
                            >
                                {heroData.secondaryButtonText}
                            </a>
                        )}

                    </div>

                    {/* SOCIAL LINKS */}

                    {heroData.showSocialLinks && (
                        <div className={styles.socialSection}>

                            <span className={styles.socialLabel}>
                                LET'S CONNECT
                            </span>

                            <div className={styles.socialLinks}>

                                {heroData.github && (
                                    <a
                                        href={heroData.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        GitHub
                                    </a>
                                )}

                                {heroData.linkedin && (
                                    <a
                                        href={heroData.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        LinkedIn
                                    </a>
                                )}

                                {heroData.email && (
                                    <a href={`mailto:${heroData.email}`}>
                                        Email
                                    </a>
                                )}

                            </div>
                        </div>
                    )}

                </div>

                {/* RIGHT PROFILE VISUAL */}

                {heroData.showProfileCard && (
                    <div className={styles.visual}>

                        <div className={styles.visualOrb}></div>

                        {/* PROFILE CARD */}

                        <div className={styles.profileCard}>

                            {/* CARD HEADER */}

                            <div className={styles.cardTop}>

                                <div className={styles.windowDots}>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>

                                <span className={styles.cardTopLabel}>
                                    {heroData.cardHeading}
                                </span>

                                <span className={styles.cardMenu}>
                                    •••
                                </span>

                            </div>

                            {/* PROFILE AVATAR */}

                            <div className={styles.profileIdentity}>

                                <div className={styles.avatarWrapper}>

                                    <div className={styles.avatar}>
                                        <img
                                            src="/zaheer.png"
                                            alt="3D cartoon avatar of the developer"
                                            className={styles.avatarImage}
                                        />
                                    </div>

                                    <span className={styles.avatarStatus}></span>

                                </div>

                                <div className={styles.profileNameWrapper}>

                                    <p className={styles.profileCaption}>
                                        {heroData.cardCaption}
                                    </p>

                                </div>

                            </div>

                            <div className={styles.cardDivider}></div>

                            {/* TECHNOLOGY STACK */}

                            <div className={styles.stackHeading}>
                                <span>TECHNOLOGY STACK</span>

                                <span className={styles.stackCount}>
                                    {String(technologies.length).padStart(2, "0")}
                                </span>
                            </div>

                            <div className={styles.technologyList}>

                                {technologies.map((tech, index) => (
                                    <div
                                        className={styles.technologyItem}
                                        key={`${tech.name}-${index}`}
                                    >

                                        <div className={styles.technologyIcon}>
                                            {tech.icon}
                                        </div>

                                        <div className={styles.technologyInfo}>
                                            <strong>{tech.name}</strong>
                                            <span>{tech.category}</span>
                                        </div>

                                    </div>
                                ))}

                            </div>

                            {/* CARD FOOTER */}

                            <div className={styles.cardFooter}>

                                <div className={styles.cardFooterStatus}>
                                    <span className={styles.statusDot}></span>
                                    {heroData.cardFooter}
                                </div>

                                <span className={styles.cardFooterCode}>
                                    {heroData.brand}.01
                                </span>

                            </div>

                        </div>

                        {/* FLOATING TECHNOLOGY CARDS */}

                        {heroData.showFloatingCards && (
                            <div className={styles.floatingCardsContainer}>

                                {floatingCards.map((card, index) => (
                                    <div
                                        key={`${card.name}-${index}`}
                                        className={styles.floatingCard}
                                        style={{
                                            "--card-index": index,
                                        }}
                                    >

                                        <span className={styles.floatingIcon}>
                                            {card.icon}
                                        </span>

                                        <div>
                                            <strong>{card.name}</strong>
                                            <small>{card.category}</small>
                                        </div>

                                    </div>
                                ))}

                            </div>
                        )}

                    </div>
                )}

            </div>
        </section>
    );
}

export default Hero;
