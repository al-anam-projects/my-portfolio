
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import styles from "./Message.module.css";

import {
    getAllMessages,
    markMessageAsRead,
    markMessageAsUnread,
    deleteMessage,
} from "../../../services/messageService";

// =========================================
// HELPERS
// =========================================

const formatDate = (date) => {
    if (!date) return "Unknown date";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Unknown date";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const formatTime = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "";
    }

    return parsedDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
    });
};

// =========================================
// ADMIN MESSAGES
// =========================================

function AdminMessages() {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [activeFilter, setActiveFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // =========================================
    // FETCH MESSAGES
    // =========================================

    const fetchMessages = async (showRefresh = false) => {
        try {
            if (showRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const response = await getAllMessages();

            const messageList = Array.isArray(response)
                ? response
                : [];

            setMessages(messageList);

            // Keep selected message updated after refresh.
            setSelectedMessage((previous) => {
                if (!previous) return null;

                return (
                    messageList.find(
                        (message) => message.id === previous.id
                    ) || null
                );
            });
        } catch (error) {
            console.error("Failed to fetch messages:", error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to load messages."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    // =========================================
    // MESSAGE STATISTICS
    // =========================================

    const totalMessages = messages.length;

    const unreadMessages = messages.filter(
        (message) => message.status === "UNREAD"
    ).length;

    const readMessages = messages.filter(
        (message) => message.status === "READ"
    ).length;

    // =========================================
    // FILTER AND SEARCH
    // =========================================

    const filteredMessages = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();

        return messages.filter((message) => {
            const matchesFilter =
                activeFilter === "ALL" ||
                message.status === activeFilter;

            const matchesSearch =
                !search ||
                message.name?.toLowerCase().includes(search) ||
                message.email?.toLowerCase().includes(search) ||
                message.subject?.toLowerCase().includes(search) ||
                message.message?.toLowerCase().includes(search);

            return matchesFilter && matchesSearch;
        });
    }, [messages, searchTerm, activeFilter]);

    // =========================================
    // OPEN MESSAGE
    // =========================================

    const handleOpenMessage = async (message) => {
        setSelectedMessage(message);

        if (message.status !== "UNREAD") {
            return;
        }

        try {
            const updatedMessage = await markMessageAsRead(
                message.id
            );

            setMessages((previous) =>
                previous.map((item) =>
                    item.id === message.id
                        ? { ...item, ...updatedMessage }
                        : item
                )
            );

            setSelectedMessage((previous) =>
                previous?.id === message.id
                    ? { ...previous, ...updatedMessage }
                    : previous
            );
        } catch (error) {
            console.error("Failed to mark message as read:", error);

            toast.error("Could not update message status.");
        }
    };

    // =========================================
    // MARK AS UNREAD
    // =========================================

    const handleMarkAsUnread = async () => {
        if (!selectedMessage || actionLoading) return;

        try {
            setActionLoading(true);

            const updatedMessage = await markMessageAsUnread(
                selectedMessage.id
            );

            setMessages((previous) =>
                previous.map((message) =>
                    message.id === selectedMessage.id
                        ? { ...message, ...updatedMessage }
                        : message
                )
            );

            setSelectedMessage((previous) =>
                previous
                    ? { ...previous, ...updatedMessage }
                    : null
            );

            toast.success("Message marked as unread.");
        } catch (error) {
            console.error("Failed to mark message as unread:", error);

            toast.error("Unable to update message.");
        } finally {
            setActionLoading(false);
        }
    };

    // =========================================
    // MARK AS READ
    // =========================================

    const handleMarkAsRead = async () => {
        if (!selectedMessage || actionLoading) return;

        try {
            setActionLoading(true);

            const updatedMessage = await markMessageAsRead(
                selectedMessage.id
            );

            setMessages((previous) =>
                previous.map((message) =>
                    message.id === selectedMessage.id
                        ? { ...message, ...updatedMessage }
                        : message
                )
            );

            setSelectedMessage((previous) =>
                previous
                    ? { ...previous, ...updatedMessage }
                    : null
            );

            toast.success("Message marked as read.");
        } catch (error) {
            console.error("Failed to mark message as read:", error);

            toast.error("Unable to update message.");
        } finally {
            setActionLoading(false);
        }
    };

    // =========================================
    // DELETE MESSAGE
    // =========================================

    const handleDeleteMessage = async () => {
        if (!selectedMessage || actionLoading) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete the message from ${selectedMessage.name}?`
        );

        if (!confirmed) return;

        try {
            setActionLoading(true);

            await deleteMessage(selectedMessage.id);

            setMessages((previous) =>
                previous.filter(
                    (message) => message.id !== selectedMessage.id
                )
            );

            setSelectedMessage(null);

            toast.success("Message deleted successfully.");
        } catch (error) {
            console.error("Failed to delete message:", error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to delete message."
            );
        } finally {
            setActionLoading(false);
        }
    };

    // =========================================
    // CLOSE DETAILS
    // =========================================

    const handleCloseDetails = () => {
        setSelectedMessage(null);
    };

    // =========================================
    // RENDER
    // =========================================

    return (
        <section className={styles.messagesPage}>

            {/* =====================================
                PAGE HEADER
            ===================================== */}

            <div className={styles.pageHeader}>
                <div>
                    <span className={styles.eyebrow}>
                        COMMUNICATION
                    </span>

                    <h1>Messages</h1>

                    <p>
                        Manage enquiries and messages received
                        through your portfolio website.
                    </p>
                </div>

                <button
                    type="button"
                    className={styles.refreshButton}
                    onClick={() => fetchMessages(true)}
                    disabled={refreshing || loading}
                >
                    <span className={refreshing ? styles.spinning : ""}>
                        ↻
                    </span>

                    {refreshing ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {/* =====================================
                STATISTICS
            ===================================== */}

            <div className={styles.statsGrid}>

                <div className={styles.statCard}>
                    <div className={styles.statIcon}>
                        <span>✉</span>
                    </div>

                    <div className={styles.statContent}>
                        <span>Total Messages</span>
                        <strong>{totalMessages}</strong>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.unreadIcon}`}>
                        <span>●</span>
                    </div>

                    <div className={styles.statContent}>
                        <span>Unread Messages</span>
                        <strong>{unreadMessages}</strong>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.readIcon}`}>
                        <span>✓</span>
                    </div>

                    <div className={styles.statContent}>
                        <span>Read Messages</span>
                        <strong>{readMessages}</strong>
                    </div>
                </div>

            </div>

            {/* =====================================
                MAIN CONTENT
            ===================================== */}

            <div
                className={`${styles.messagesLayout} ${
                    selectedMessage ? styles.hasSelection : ""
                }`}
            >

                {/* =====================================
                    MESSAGE INBOX
                ===================================== */}

                <div className={styles.inboxCard}>

                    <div className={styles.inboxHeader}>
                        <div>
                            <h2>Inbox</h2>

                            <span>
                                {filteredMessages.length} messages
                            </span>
                        </div>
                    </div>

                    {/* SEARCH */}

                    <div className={styles.searchBox}>
                        <span>⌕</span>

                        <input
                            type="search"
                            placeholder="Search messages..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                        />

                        {searchTerm && (
                            <button
                                type="button"
                                onClick={() => setSearchTerm("")}
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    {/* FILTERS */}

                    <div className={styles.filterTabs}>
                        <button
                            type="button"
                            className={
                                activeFilter === "ALL"
                                    ? styles.activeFilter
                                    : ""
                            }
                            onClick={() => setActiveFilter("ALL")}
                        >
                            All
                            <span>{totalMessages}</span>
                        </button>

                        <button
                            type="button"
                            className={
                                activeFilter === "UNREAD"
                                    ? styles.activeFilter
                                    : ""
                            }
                            onClick={() => setActiveFilter("UNREAD")}
                        >
                            Unread
                            <span>{unreadMessages}</span>
                        </button>

                        <button
                            type="button"
                            className={
                                activeFilter === "READ"
                                    ? styles.activeFilter
                                    : ""
                            }
                            onClick={() => setActiveFilter("READ")}
                        >
                            Read
                            <span>{readMessages}</span>
                        </button>
                    </div>

                    {/* MESSAGE LIST */}

                    <div className={styles.messageList}>

                        {loading ? (
                            <div className={styles.stateMessage}>
                                <span className={styles.loader} />
                                <p>Loading messages...</p>
                            </div>
                        ) : filteredMessages.length === 0 ? (
                            <div className={styles.stateMessage}>
                                <div className={styles.emptyIcon}>
                                    ✉
                                </div>

                                <h3>No messages found</h3>

                                <p>
                                    {searchTerm
                                        ? "Try changing your search."
                                        : activeFilter === "UNREAD"
                                            ? "You have no unread messages."
                                            : activeFilter === "READ"
                                                ? "You have no read messages."
                                                : "Messages submitted through your contact form will appear here."}
                                </p>
                            </div>
                        ) : (
                            filteredMessages.map((message) => (
                                <button
                                    type="button"
                                    key={message.id}
                                    className={`${styles.messageItem} ${
                                        message.status === "UNREAD"
                                            ? styles.unreadMessage
                                            : ""
                                    } ${
                                        selectedMessage?.id === message.id
                                            ? styles.selectedMessage
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleOpenMessage(message)
                                    }
                                >
                                    <div className={styles.messageAvatar}>
                                        {message.name
                                            ?.trim()
                                            ?.charAt(0)
                                            ?.toUpperCase() || "?"}
                                    </div>

                                    <div className={styles.messagePreview}>
                                        <div className={styles.messageTop}>
                                            <strong>
                                                {message.name}
                                            </strong>

                                            <span className={styles.messageDate}>
                                                {formatDate(message.createdAt)}
                                            </span>
                                        </div>

                                        <div className={styles.messageSubject}>
                                            {message.subject}
                                        </div>

                                        <p>
                                            {message.message}
                                        </p>

                                        <div className={styles.messageBottom}>
                                            <span>{message.email}</span>

                                            {message.status === "UNREAD" && (
                                                <span className={styles.unreadBadge}>
                                                    Unread
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </button>
                            ))
                        )}

                    </div>
                </div>

                {/* =====================================
                    MESSAGE DETAILS
                ===================================== */}

                <div className={styles.detailsCard}>

                    {!selectedMessage ? (
                        <div className={styles.detailsEmpty}>
                            <div className={styles.detailsEmptyIcon}>
                                <span>✉</span>
                            </div>

                            <h3>Select a message</h3>

                            <p>
                                Choose a message from your inbox
                                to view its full details.
                            </p>
                        </div>
                    ) : (
                        <div className={styles.detailsContent}>

                            {/* DETAILS HEADER */}

                            <div className={styles.detailsHeader}>
                                <div>
                                    <span className={styles.eyebrow}>
                                        MESSAGE DETAILS
                                    </span>

                                    <h2>{selectedMessage.subject}</h2>
                                </div>

                                <button
                                    type="button"
                                    className={styles.closeDetailsButton}
                                    onClick={handleCloseDetails}
                                    aria-label="Close message details"
                                >
                                    ×
                                </button>
                            </div>

                            {/* SENDER */}

                            <div className={styles.senderInfo}>
                                <div className={styles.senderAvatar}>
                                    {selectedMessage.name
                                        ?.trim()
                                        ?.charAt(0)
                                        ?.toUpperCase() || "?"}
                                </div>

                                <div className={styles.senderText}>
                                    <strong>{selectedMessage.name}</strong>

                                    <a href={`mailto:${selectedMessage.email}`}>
                                        {selectedMessage.email}
                                    </a>
                                </div>
                            </div>

                            {/* DATE AND STATUS */}

                            <div className={styles.detailsMeta}>
                                <div>
                                    <span>Received</span>

                                    <strong>
                                        {formatDate(selectedMessage.createdAt)}
                                        {" · "}
                                        {formatTime(selectedMessage.createdAt)}
                                    </strong>
                                </div>

                                <div>
                                    <span>Status</span>

                                    <span
                                        className={
                                            selectedMessage.status === "UNREAD"
                                                ? styles.unreadStatus
                                                : styles.readStatus
                                        }
                                    >
                                        {selectedMessage.status}
                                    </span>
                                </div>
                            </div>

                            {/* MESSAGE BODY */}

                            <div className={styles.messageBody}>
                                <span>MESSAGE</span>

                                <p>{selectedMessage.message}</p>
                            </div>

                            {/* ACTIONS */}

                            <div className={styles.detailsActions}>

                                <a
                                    href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                                        `Re: ${selectedMessage.subject}`
                                    )}`}
                                    className={styles.replyButton}
                                >
                                    <span>↗</span>
                                    Reply via Email
                                </a>

                                {selectedMessage.status === "UNREAD" ? (
                                    <button
                                        type="button"
                                        className={styles.secondaryButton}
                                        onClick={handleMarkAsRead}
                                        disabled={actionLoading}
                                    >
                                        ✓ Mark as Read
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        className={styles.secondaryButton}
                                        onClick={handleMarkAsUnread}
                                        disabled={actionLoading}
                                    >
                                        ● Mark as Unread
                                    </button>
                                )}

                                <button
                                    type="button"
                                    className={styles.deleteButton}
                                    onClick={handleDeleteMessage}
                                    disabled={actionLoading}
                                >
                                    Delete Message
                                </button>

                            </div>

                        </div>
                    )}

                </div>

            </div>
        </section>
    );
}

export default AdminMessages;
