
import api from "./api";

// ============================================
// PUBLIC APIs
// ============================================

// GET PUBLIC CONTACT DETAILS
export const getContactDetails = async () => {
    const response = await api.get("/contact");
    return response.data;
};

// ============================================
// ADMIN APIs
// ============================================

// GET ADMIN CONTACT DETAILS
export const getAdminContactDetails = async () => {
    const response = await api.get("/admin/contact");
    return response.data;
};

// CREATE / UPDATE CONTACT DETAILS
export const saveContactDetails = async (contactData) => {
    const response = await api.put(
        "/admin/contact",
        contactData
    );

    return response.data;
};

// ============================================
// DEFAULT EXPORT
// ============================================

const contactService = {
    getContactDetails,
    getAdminContactDetails,
    saveContactDetails,
};

export default contactService;
