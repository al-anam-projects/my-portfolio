
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import styles from "./Contact.module.css";

import { getContactDetails } from "../../../services/contactService";
import { submitContactMessage } from "../../../services/messageService";

// =========================================
// INITIAL FORM
// =========================================

const initialForm = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

// =========================================
// EMAIL VALIDATION
// =========================================

const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// =========================================
// CONTACT COMPONENT
// =========================================

function Contact() {

    const [formData, setFormData] = useState(initialForm);
    const [contactDetails, setContactDetails] = useState(null);

    const [loading, setLoading] = useState(false);
    const [contactLoading, setContactLoading] = useState(true);

    // =========================================
    // FETCH CONTACT DETAILS
    // =========================================

    useEffect(() => {

        let isMounted = true;

        const fetchContactDetails = async () => {

            try {

                const response = await getContactDetails();

                if (isMounted) {
                    setContactDetails(response || null);
                }

            } catch (error) {

                console.error(
                    "Failed to load contact details:",
                    error
                );

                if (isMounted) {
                    setContactDetails(null);
                }

            } finally {

                if (isMounted) {
                    setContactLoading(false);
                }
            }
        };

        fetchContactDetails();

        return () => {
            isMounted = false;
        };

    }, []);

    // =========================================
    // FORM INPUT CHANGE
    // =========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // =========================================
    // SUBMIT MESSAGE
    // =========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (loading) return;

        const payload = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
        };

        // REQUIRED FIELD VALIDATION

        if (
            !payload.name ||
            !payload.email ||
            !payload.subject ||
            !payload.message
        ) {
            toast.error("Please fill in all fields.");
            return;
        }

        // EMAIL VALIDATION

        if (!isValidEmail(payload.email)) {
            toast.error("Please enter a valid email address.");
            return;
        }

        // LENGTH VALIDATION

        if (
            payload.name.length > 100 ||
            payload.email.length > 150 ||
            payload.subject.length > 200 ||
            payload.message.length > 5000
        ) {
            toast.error("One or more fields exceed the allowed length.");
            return;
        }

        setLoading(true);

        try {

            await submitContactMessage(payload);

            toast.success(
                "Your message has been sent successfully!"
            );

            setFormData({ ...initialForm });

        } catch (error) {

            console.error(
                "Contact message submission failed:",
                error
            );

            toast.error(
                error?.response?.data?.message ||
                "Unable to send your message. Please try again."
            );

        } finally {

            setLoading(false);
        }
    };

    // =========================================
    // CONTACT DETAILS
    // =========================================

    const email = contactDetails?.email?.trim() || "";
    const phone = contactDetails?.phone?.trim() || "";
    const whatsapp = contactDetails?.whatsapp?.trim() || "";
    const location = contactDetails?.location?.trim() || "";

    const githubUrl = contactDetails?.githubUrl?.trim() || "";
    const linkedinUrl = contactDetails?.linkedinUrl?.trim() || "";

    const professionalFocus =
        contactDetails?.professionalFocus ||
        "Software Development & AI";

    const openToOpportunities =
        contactDetails?.openToOpportunities ?? true;

    // =========================================
    // WHATSAPP URL
    // =========================================

    const whatsappNumber = whatsapp.replace(/\D/g, "");

    const whatsappUrl = whatsappNumber
        ? `https://wa.me/${whatsappNumber}`
        : "";

    // =========================================
    // RENDER
    // =========================================

    return (

        <section id="contact" className={styles.contact}>

            <div className={styles.container}>

                {/* SECTION HEADER */}

                <div className={styles.sectionHeader}>

                    <span className={styles.eyebrow}>
                        Get In Touch
                    </span>

                    <h2 className={styles.sectionTitle}>
                        Let's Work <span>Together</span>
                    </h2>

                    <div className={styles.headingLine} />

                    <p className={styles.sectionDescription}>
                        Have an opportunity, project, or idea?
                        Feel free to reach out. I'd love to connect.
                    </p>

                </div>

                <div className={styles.contactGrid}>

                    {/* ================================= */}
                    {/* CONTACT INFORMATION */}
                    {/* ================================= */}

                    <div className={styles.infoCard}>

                        <div className={styles.infoHeading}>

                            <span className={styles.infoEyebrow}>
                                CONTACT DETAILS
                            </span>

                            <h3>Let's Connect</h3>

                            <p>
                                I'm always interested in discussing
                                software development, AI engineering,
                                opportunities and collaborations.
                            </p>

                        </div>

                        <div className={styles.contactDetails}>

                            {/* EMAIL */}

                            {email && (

                                <a
                                    href={`mailto:${email}`}
                                    className={styles.detailItem}
                                >

                                    <span className={styles.detailIcon}>
                                        ✉
                                    </span>

                                    <span className={styles.detailText}>
                                        <small>Email Address</small>
                                        <strong>{email}</strong>
                                    </span>

                                </a>

                            )}

                            {/* PHONE */}

                            {phone && (

                                <a
                                    href={`tel:${phone.replace(/\s/g, "")}`}
                                    className={styles.detailItem}
                                >

                                    <span className={styles.detailIcon}>
                                        ☎
                                    </span>

                                    <span className={styles.detailText}>
                                        <small>Phone Number</small>
                                        <strong>{phone}</strong>
                                    </span>

                                </a>

                            )}

                            {/* WHATSAPP */}

                            {whatsapp && whatsappUrl && (

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.detailItem}
                                >

                                    <span className={styles.detailIcon}>
                                        ◉
                                    </span>

                                    <span className={styles.detailText}>
                                        <small>WhatsApp</small>
                                        <strong>{whatsapp}</strong>
                                    </span>

                                </a>

                            )}

                            {/* LOCATION */}

                            {location && (

                                <div className={styles.detailItem}>

                                    <span className={styles.detailIcon}>
                                        ⌖
                                    </span>

                                    <span className={styles.detailText}>
                                        <small>Location</small>
                                        <strong>{location}</strong>
                                    </span>

                                </div>

                            )}

                            {/* PROFESSIONAL FOCUS */}

                            <div className={styles.detailItem}>

                                <span className={styles.detailIcon}>
                                    ⌘
                                </span>

                                <span className={styles.detailText}>
                                    <small>Professional Focus</small>
                                    <strong>{professionalFocus}</strong>
                                </span>

                            </div>

                            {/* LOADING */}

                            {contactLoading && (
                                <p>Loading contact information...</p>
                            )}

                            {/* EMPTY STATE */}

                            {!contactLoading &&
                                !email &&
                                !phone &&
                                !whatsapp &&
                                !location && (

                                    <p>
                                        Contact information is not
                                        available right now.
                                    </p>

                                )}

                        </div>

                        {/* SOCIAL LINKS */}

                        {(githubUrl || linkedinUrl) && (

                            <div className={styles.socialSection}>

                                <p>Find me on</p>

                                <div className={styles.socialLinks}>

                                    {githubUrl && (

                                        <a
                                            href={githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            GitHub
                                        </a>

                                    )}

                                    {linkedinUrl && (

                                        <a
                                            href={linkedinUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            LinkedIn
                                        </a>

                                    )}

                                </div>

                            </div>

                        )}

                        {/* AVAILABILITY */}

                        <div className={styles.availability}>

                            <span
                                className={styles.availabilityDot}
                                style={{
                                    opacity: openToOpportunities ? 1 : 0.35,
                                }}
                            />

                            {openToOpportunities
                                ? "Open to opportunities"
                                : "Currently unavailable for opportunities"}

                        </div>

                    </div>

                    {/* ================================= */}
                    {/* CONTACT FORM */}
                    {/* ================================= */}

                    <div className={styles.formCard}>

                        <div className={styles.formHeading}>

                            <span>HAVE A PROJECT IN MIND?</span>

                            <h3>Send Me a Message</h3>

                            <p>
                                Fill out the form below and I'll be happy
                                to hear from you.
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className={styles.form}
                        >

                            {/* NAME + EMAIL */}

                            <div className={styles.inputRow}>

                                <div className={styles.formGroup}>

                                    <label htmlFor="contact-name">
                                        Your Name
                                    </label>

                                    <input
                                        id="contact-name"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        autoComplete="name"
                                        maxLength={100}
                                        required
                                        disabled={loading}
                                    />

                                </div>

                                <div className={styles.formGroup}>

                                    <label htmlFor="contact-email">
                                        Email Address
                                    </label>

                                    <input
                                        id="contact-email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        autoComplete="email"
                                        maxLength={150}
                                        required
                                        disabled={loading}
                                    />

                                </div>

                            </div>

                            {/* SUBJECT */}

                            <div className={styles.formGroup}>

                                <label htmlFor="contact-subject">
                                    Subject
                                </label>

                                <input
                                    id="contact-subject"
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What would you like to discuss?"
                                    maxLength={200}
                                    required
                                    disabled={loading}
                                />

                            </div>

                            {/* MESSAGE */}

                            <div className={styles.formGroup}>

                                <label htmlFor="contact-message">
                                    Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows={6}
                                    maxLength={5000}
                                    required
                                    disabled={loading}
                                />

                            </div>

                            {/* SUBMIT */}

                            <button
                                type="submit"
                                disabled={loading}
                                className={styles.submitButton}
                            >

                                {loading
                                    ? "Sending..."
                                    : "Send Message"}

                                <span>
                                    {loading ? "..." : "➤"}
                                </span>

                            </button>

                            <p className={styles.formNote}>
                                Your information will be used only
                                to respond to your enquiry.
                            </p>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Contact;
