
import { useState } from "react";
import { toast } from "react-toastify";
import styles from "./Contact.module.css";

const initialForm = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

function Contact() {
    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            toast.error("Please fill in all fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            toast.error("Please enter a valid email address.");
            return;
        }

        setLoading(true);

        try {
            // Spring Boot API integration will be added later.
            await new Promise((resolve) => setTimeout(resolve, 1000));

            toast.success("Demo submission successful!");
            setFormData(initialForm);
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className={styles.contact}>
            <div className={styles.container}>

                <div className={styles.sectionHeader}>
                    <span className={styles.eyebrow}>Get In Touch</span>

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

                    {/* CONTACT INFORMATION */}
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

                            <a
                                href="mailto:yourmail@example.com"
                                className={styles.detailItem}
                            >
                                <span className={styles.detailIcon}>✉</span>
                                <span className={styles.detailText}>
                                    <small>Email Address</small>
                                    <strong>yourmail@example.com</strong>
                                </span>
                            </a>

                            <div className={styles.detailItem}>
                                <span className={styles.detailIcon}>⌖</span>
                                <span className={styles.detailText}>
                                    <small>Location</small>
                                    <strong>Tuticorin, Tamil Nadu, India</strong>
                                </span>
                            </div>

                            <div className={styles.detailItem}>
                                <span className={styles.detailIcon}>⌘</span>
                                <span className={styles.detailText}>
                                    <small>Professional Focus</small>
                                    <strong>Software Development & AI</strong>
                                </span>
                            </div>
                        </div>

                        <div className={styles.socialSection}>
                            <p>Find me on</p>

                            <div className={styles.socialLinks}>
                                <a
                                    href="https://github.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    GitHub
                                </a>

                                <a
                                    href="https://linkedin.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    LinkedIn
                                </a>
                            </div>
                        </div>

                        <div className={styles.availability}>
                            <span className={styles.availabilityDot} />
                            Open to opportunities
                        </div>
                    </div>

                    {/* CONTACT FORM */}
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
                                        required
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
                                        required
                                    />
                                </div>
                            </div>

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
                                    required
                                />
                            </div>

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
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={styles.submitButton}
                            >
                                {loading ? "Sending..." : "Send Message"}
                                <span>➤</span>
                            </button>

                            <p className={styles.formNote}>
                                Your message is currently handled by a
                                frontend demo. Backend delivery will be
                                enabled later.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;
