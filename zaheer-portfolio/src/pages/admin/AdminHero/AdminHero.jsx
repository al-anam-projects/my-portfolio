
import { useEffect, useState } from "react";
import styles from "./AdminHero.module.css";
import heroService from "../../../services/heroService";

const defaultData = {
    brand: "MZH",
    availability: "Open to Software Developer Opportunities",
    eyebrow: "HELLO, WELCOME TO MY PORTFOLIO",
    firstName: "Mohammed",
    lastName: "Zaheer Hussain",
    headingSuffix: ".",
    designation: "Software Developer & AI Engineer",
    description:
        "I am a B.Tech graduate in Artificial Intelligence and Data Science, passionate about building modern software applications and intelligent AI-powered solutions.",
    technologyTags: "Java, Spring Boot, React, AI / ML",

    primaryButtonText: "Explore My Projects",
    primaryButtonLink: "#projects",
    secondaryButtonText: "Download Resume",
    secondaryButtonLink: "/resume.pdf",

    github: "https://github.com/YOUR_USERNAME",
    linkedin: "https://www.linkedin.com/in/YOUR_USERNAME/",
    email: "YOUR_EMAIL@example.com",

    cardHeading: "PERSONAL PROFILE",
    cardCaption: "DEVELOPER IDENTITY",
    cardName: "Mohammed Zaheer Hussain M.",
    cardRole: "Software Developer & AI Engineer",
    cardLogo: "MZH",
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

function Field({
    label,
    value,
    onChange,
    placeholder,
    multiline = false,
}) {
    return (
        <div className={styles.field}>
            <label>{label}</label>

            {multiline ? (
                <textarea
                    value={value ?? ""}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    rows={4}
                />
            ) : (
                <input
                    value={value ?? ""}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                />
            )}
        </div>
    );
}

function Toggle({ label, checked, onChange }) {
    return (
        <label className={styles.toggleRow}>
            <span>{label}</span>

            <input
                type="checkbox"
                checked={Boolean(checked)}
                onChange={(e) => onChange(e.target.checked)}
            />

            <span className={styles.toggleTrack} />
        </label>
    );
}

function Hero() {
    const [data, setData] = useState(defaultData);
    const [activeTab, setActiveTab] = useState("content");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [savedMessage, setSavedMessage] = useState("");
    const [error, setError] = useState("");

    // =====================================
    // FETCH HERO CONTENT
    // =====================================

    const fetchHero = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await heroService.getAdminHero();

            setData({
                ...defaultData,
                ...response,
            });
        } catch (err) {
            console.error("Failed to load Hero:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load Hero content. Please refresh the page."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHero();
    }, []);

    // =====================================
    // SUCCESS MESSAGE
    // =====================================

    useEffect(() => {
        if (!savedMessage) return;

        const timer = setTimeout(() => {
            setSavedMessage("");
        }, 2500);

        return () => clearTimeout(timer);
    }, [savedMessage]);

    // =====================================
    // UPDATE FIELD
    // =====================================

    const updateField = (key, value) => {
        setData((current) => ({
            ...current,
            [key]: value,
        }));
    };

    // =====================================
    // SAVE HERO CONTENT
    // =====================================

    const saveChanges = async () => {
        try {
            setSaving(true);
            setError("");
            setSavedMessage("");

            const response = await heroService.updateHero(data);

            setData({
                ...defaultData,
                ...response,
            });

            setSavedMessage("Hero settings saved successfully.");
        } catch (err) {
            console.error("Failed to save Hero:", err);

            setError(
                err.response?.data?.message ||
                "Failed to save Hero settings."
            );
        } finally {
            setSaving(false);
        }
    };

    // =====================================
    // RESET HERO CONTENT
    // =====================================

    const resetChanges = async () => {
        const confirmed = window.confirm(
            "Reset all Hero settings to defaults?"
        );

        if (!confirmed) return;

        try {
            setSaving(true);
            setError("");
            setSavedMessage("");

            const response = await heroService.updateHero(defaultData);

            setData({
                ...defaultData,
                ...response,
            });

            setSavedMessage("Default settings restored.");
        } catch (err) {
            console.error("Failed to reset Hero:", err);

            setError(
                err.response?.data?.message ||
                "Failed to restore default settings."
            );
        } finally {
            setSaving(false);
        }
    };

    // =====================================
    // TABS
    // =====================================

    const tabs = [
        { id: "content", label: "Main Content" },
        { id: "buttons", label: "Buttons & Links" },
        { id: "profile", label: "Profile Card" },
        { id: "design", label: "Visibility" },
    ];

    // =====================================
    // LOADING STATE
    // =====================================

    if (loading) {
        return (
            <div className={styles.page}>
                <div className={styles.stateMessage}>
                    <span className={styles.loader} />
                    Loading Hero content...
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>

            {/* PAGE HEADER */}

            <div className={styles.pageHeader}>
                <div>
                    <div className={styles.breadcrumb}>
                        ADMIN / WEBSITE CONTENT / HERO
                    </div>

                    <h1>Hero Section</h1>

                    <p>
                        Manage your portfolio introduction, identity,
                        technology stack and profile presentation.
                    </p>
                </div>

                <div className={styles.headerActions}>
                    <button
                        className={styles.resetButton}
                        onClick={resetChanges}
                        type="button"
                        disabled={saving}
                    >
                        Reset
                    </button>

                    <button
                        className={styles.saveButton}
                        onClick={saveChanges}
                        type="button"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "✓ Save Changes"}
                    </button>
                </div>
            </div>

            {/* STATUS MESSAGES */}

            {savedMessage && (
                <div className={styles.successMessage}>
                    ✓ {savedMessage}
                </div>
            )}

            {error && (
                <div className={styles.errorMessage}>
                    ⚠ {error}
                </div>
            )}

            {/* EDITOR AND PREVIEW */}

            <div className={styles.workspace}>

                {/* EDITOR */}

                <section className={styles.editor}>

                    <div className={styles.editorHeader}>
                        <div>
                            <h2>Hero Configuration</h2>
                            <p>Edit your public portfolio content.</p>
                        </div>

                        <span className={styles.editBadge}>
                            EDITOR
                        </span>
                    </div>

                    {/* TABS */}

                    <div className={styles.tabs}>
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                className={
                                    activeTab === tab.id
                                        ? styles.activeTab
                                        : ""
                                }
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className={styles.formContent}>

                        {/* MAIN CONTENT */}

                        {activeTab === "content" && (
                            <>
                                <div className={styles.sectionHeading}>
                                    <h3>Identity & Introduction</h3>
                                    <p>
                                        Control your name and introduction.
                                    </p>
                                </div>

                                <div className={styles.twoColumns}>
                                    <Field
                                        label="Logo Text"
                                        value={data.brand}
                                        onChange={(v) =>
                                            updateField("brand", v)
                                        }
                                    />

                                    <Field
                                        label="Avatar / Profile Logo"
                                        value={data.cardLogo}
                                        onChange={(v) =>
                                            updateField("cardLogo", v)
                                        }
                                    />
                                </div>

                                <Field
                                    label="Availability Message"
                                    value={data.availability}
                                    onChange={(v) =>
                                        updateField("availability", v)
                                    }
                                />

                                <Field
                                    label="Eyebrow Text"
                                    value={data.eyebrow}
                                    onChange={(v) =>
                                        updateField("eyebrow", v)
                                    }
                                />

                                <div className={styles.twoColumns}>
                                    <Field
                                        label="First Name"
                                        value={data.firstName}
                                        onChange={(v) =>
                                            updateField("firstName", v)
                                        }
                                    />

                                    <Field
                                        label="Last Name"
                                        value={data.lastName}
                                        onChange={(v) =>
                                            updateField("lastName", v)
                                        }
                                    />
                                </div>

                                <Field
                                    label="Heading Suffix"
                                    value={data.headingSuffix}
                                    onChange={(v) =>
                                        updateField("headingSuffix", v)
                                    }
                                />

                                <Field
                                    label="Designation"
                                    value={data.designation}
                                    onChange={(v) =>
                                        updateField("designation", v)
                                    }
                                />

                                <Field
                                    label="Introduction Description"
                                    value={data.description}
                                    onChange={(v) =>
                                        updateField("description", v)
                                    }
                                    multiline
                                />

                                <Field
                                    label="Technology Tags"
                                    value={data.technologyTags}
                                    onChange={(v) =>
                                        updateField("technologyTags", v)
                                    }
                                    placeholder="Java, Spring Boot, React, AI / ML"
                                />

                                <span className={styles.helpText}>
                                    Separate technology tags with commas.
                                </span>
                            </>
                        )}

                        {/* BUTTONS AND LINKS */}

                        {activeTab === "buttons" && (
                            <>
                                <div className={styles.sectionHeading}>
                                    <h3>Call To Action</h3>
                                    <p>
                                        Configure your main Hero buttons.
                                    </p>
                                </div>

                                <Field
                                    label="Primary Button Text"
                                    value={data.primaryButtonText}
                                    onChange={(v) =>
                                        updateField("primaryButtonText", v)
                                    }
                                />

                                <Field
                                    label="Primary Button Destination"
                                    value={data.primaryButtonLink}
                                    onChange={(v) =>
                                        updateField("primaryButtonLink", v)
                                    }
                                />

                                <Field
                                    label="Secondary Button Text"
                                    value={data.secondaryButtonText}
                                    onChange={(v) =>
                                        updateField("secondaryButtonText", v)
                                    }
                                />

                                <Field
                                    label="Secondary Button Destination"
                                    value={data.secondaryButtonLink}
                                    onChange={(v) =>
                                        updateField("secondaryButtonLink", v)
                                    }
                                />

                                <div className={styles.sectionHeading}>
                                    <h3>Social Media</h3>
                                    <p>
                                        Update your public contact links.
                                    </p>
                                </div>

                                <Field
                                    label="GitHub URL"
                                    value={data.github}
                                    onChange={(v) =>
                                        updateField("github", v)
                                    }
                                />

                                <Field
                                    label="LinkedIn URL"
                                    value={data.linkedin}
                                    onChange={(v) =>
                                        updateField("linkedin", v)
                                    }
                                />

                                <Field
                                    label="Email Address"
                                    value={data.email}
                                    onChange={(v) =>
                                        updateField("email", v)
                                    }
                                />
                            </>
                        )}

                        {/* PROFILE CARD */}

                        {activeTab === "profile" && (
                            <>
                                <div className={styles.sectionHeading}>
                                    <h3>Profile Card</h3>
                                    <p>
                                        Manage the card displayed beside
                                        your introduction.
                                    </p>
                                </div>

                                <Field
                                    label="Card Heading"
                                    value={data.cardHeading}
                                    onChange={(v) =>
                                        updateField("cardHeading", v)
                                    }
                                />

                                <Field
                                    label="Identity Caption"
                                    value={data.cardCaption}
                                    onChange={(v) =>
                                        updateField("cardCaption", v)
                                    }
                                />

                                <Field
                                    label="Profile Name"
                                    value={data.cardName}
                                    onChange={(v) =>
                                        updateField("cardName", v)
                                    }
                                />

                                <Field
                                    label="Profile Designation"
                                    value={data.cardRole}
                                    onChange={(v) =>
                                        updateField("cardRole", v)
                                    }
                                />

                                <Field
                                    label="Technology Stack"
                                    value={data.technologies}
                                    onChange={(v) =>
                                        updateField("technologies", v)
                                    }
                                    multiline
                                />

                                <span className={styles.helpText}>
                                    One technology per line:
                                    Name | Category | Icon
                                </span>

                                <div className={styles.sectionHeading}>
                                    <h3>Floating Technology Cards</h3>
                                    <p>
                                        Manage the small cards around
                                        your profile.
                                    </p>
                                </div>

                                <Field
                                    label="Floating Cards"
                                    value={data.floatingCards}
                                    onChange={(v) =>
                                        updateField("floatingCards", v)
                                    }
                                    multiline
                                />

                                <span className={styles.helpText}>
                                    One card per line:
                                    Name | Category | Icon
                                </span>

                                <Field
                                    label="Profile Card Footer"
                                    value={data.cardFooter}
                                    onChange={(v) =>
                                        updateField("cardFooter", v)
                                    }
                                />
                            </>
                        )}

                        {/* VISIBILITY */}

                        {activeTab === "design" && (
                            <>
                                <div className={styles.sectionHeading}>
                                    <h3>Section Visibility</h3>
                                    <p>
                                        Choose which elements appear on
                                        your public Hero section.
                                    </p>
                                </div>

                                <div className={styles.visibilityList}>
                                    {[
                                        ["showAvailability", "Availability Badge"],
                                        ["showEyebrow", "Welcome Text"],
                                        ["showDescription", "Description"],
                                        ["showTechnologyTags", "Technology Tags"],
                                        ["showPrimaryButton", "Primary Button"],
                                        ["showSecondaryButton", "Secondary Button"],
                                        ["showSocialLinks", "Social Links"],
                                        ["showProfileCard", "Profile Card"],
                                        ["showFloatingCards", "Floating Cards"],
                                    ].map(([key, label]) => (
                                        <Toggle
                                            key={key}
                                            label={label}
                                            checked={data[key]}
                                            onChange={(v) =>
                                                updateField(key, v)
                                            }
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* EDITOR FOOTER */}

                    <div className={styles.editorFooter}>
                        <span>
                            Changes are saved to your portfolio database
                            when you click Save.
                        </span>

                        <button
                            type="button"
                            onClick={saveChanges}
                            className={styles.saveButton}
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save Hero"}
                        </button>
                    </div>
                </section>

                {/* LIVE PREVIEW */}

                <aside className={styles.preview}>
                    <div className={styles.previewHeader}>
                        <div>
                            <h2>Content Preview</h2>
                            <p>Preview your current settings.</p>
                        </div>

                        <span className={styles.previewBadge}>
                            LIVE EDITOR
                        </span>
                    </div>

                    <div className={styles.previewCanvas}>

                        <div className={styles.previewBrand}>
                            <span>{data.brand || "MZH"}</span>
                            <small>PORTFOLIO</small>
                        </div>

                        {data.showAvailability && (
                            <div className={styles.previewAvailability}>
                                <i />
                                {data.availability}
                            </div>
                        )}

                        {data.showEyebrow && (
                            <p className={styles.previewEyebrow}>
                                {data.eyebrow}
                            </p>
                        )}

                        <h2 className={styles.previewName}>
                            {data.firstName}
                            <br />
                            <span>{data.lastName}</span>
                            {data.headingSuffix}
                        </h2>

                        <h3 className={styles.previewDesignation}>
                            {data.designation}
                        </h3>

                        {data.showDescription && (
                            <p className={styles.previewDescription}>
                                {data.description}
                            </p>
                        )}

                        {data.showTechnologyTags && (
                            <div className={styles.previewTags}>
                                {(data.technologyTags || "")
                                    .split(",")
                                    .filter((tag) => tag.trim())
                                    .map((tag, index) => (
                                        <span key={`${tag}-${index}`}>
                                            {tag.trim()}
                                        </span>
                                    ))}
                            </div>
                        )}

                        <div className={styles.previewButtons}>
                            {data.showPrimaryButton && (
                                <span>{data.primaryButtonText}</span>
                            )}

                            {data.showSecondaryButton && (
                                <span>{data.secondaryButtonText}</span>
                            )}
                        </div>

                        {data.showSocialLinks && (
                            <div className={styles.previewSocial}>
                                <span>GITHUB</span>
                                <span>LINKEDIN</span>
                                <span>EMAIL</span>
                            </div>
                        )}

                        {data.showProfileCard && (
                            <div className={styles.previewProfileCard}>
                                <div className={styles.previewCardTop}>
                                    <span>{data.cardHeading}</span>
                                    <span>•••</span>
                                </div>

                                <div className={styles.previewIdentity}>
                                    <div className={styles.previewAvatar}>
                                        {data.cardLogo}
                                    </div>

                                    <div>
                                        <small>{data.cardCaption}</small>
                                        <strong>{data.cardName}</strong>
                                        <span>{data.cardRole}</span>
                                    </div>
                                </div>

                                <div className={styles.previewStack}>
                                    {(data.technologies || "")
                                        .split("\n")
                                        .filter((line) => line.trim())
                                        .map((line, index) => {
                                            const [name, category, icon] =
                                                line.split("|").map(
                                                    (v) => v.trim()
                                                );

                                            return (
                                                <div key={index}>
                                                    <span>{icon}</span>
                                                    <strong>{name}</strong>
                                                    <small>{category}</small>
                                                </div>
                                            );
                                        })}
                                </div>

                                <div className={styles.previewCardFooter}>
                                    <i />
                                    {data.cardFooter}
                                </div>
                            </div>
                        )}

                        {data.showFloatingCards && (
                            <div className={styles.previewFloating}>
                                {(data.floatingCards || "")
                                    .split("\n")
                                    .filter((line) => line.trim())
                                    .map((line, index) => {
                                        const [name, category, icon] =
                                            line.split("|").map(
                                                (v) => v.trim()
                                            );

                                        return (
                                            <div key={index}>
                                                <span>{icon}</span>
                                                <strong>{name}</strong>
                                                <small>{category}</small>
                                            </div>
                                        );
                                    })}
                            </div>
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default Hero;
