
import api from "./api";

// =========================================
// PUBLIC - SUBMIT CONTACT MESSAGE
// =========================================

export const submitContactMessage = async (messageData) => {
    const response = await api.post("/messages", messageData);
    return response.data;
};

// =========================================
// ADMIN - GET ALL MESSAGES
// =========================================

export const getAllMessages = async () => {
    const response = await api.get("/admin/messages");
    return response.data;
};

// =========================================
// ADMIN - GET MESSAGE BY ID
// =========================================

export const getMessageById = async (id) => {
    const response = await api.get(`/admin/messages/${id}`);
    return response.data;
};

// =========================================
// ADMIN - MARK AS READ
// =========================================

export const markMessageAsRead = async (id) => {
    const response = await api.patch(`/admin/messages/${id}/read`);
    return response.data;
};

// =========================================
// ADMIN - MARK AS UNREAD
// =========================================

export const markMessageAsUnread = async (id) => {
    const response = await api.patch(`/admin/messages/${id}/unread`);
    return response.data;
};

// =========================================
// ADMIN - DELETE MESSAGE
// =========================================

export const deleteMessage = async (id) => {
    const response = await api.delete(`/admin/messages/${id}`);
    return response.data;
};

// =========================================
// ADMIN - GET UNREAD COUNT
// =========================================

export const getUnreadMessageCount = async () => {
    const response = await api.get("/admin/messages/unread-count");
    return response.data;
};

// =========================================
// DEFAULT EXPORT
// =========================================

const messageService = {
    submitContactMessage,
    getAllMessages,
    getMessageById,
    markMessageAsRead,
    markMessageAsUnread,
    deleteMessage,
    getUnreadMessageCount,
};

export default messageService;
