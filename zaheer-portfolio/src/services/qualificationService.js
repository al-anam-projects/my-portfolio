
import api from "./api";

// =========================================
// PUBLIC APIs
// =========================================

// Get active qualifications by type
// type: EDUCATION or CERTIFICATION

export const getQualifications = async (type) => {
    const response = await api.get("/qualifications", {
        params: { type },
    });

    return response.data;
};

// Get one qualification by ID and type

export const getQualificationById = async (id, type) => {
    const response = await api.get(`/qualifications/${id}`, {
        params: { type },
    });

    return response.data;
};

// =========================================
// ADMIN APIs
// =========================================

// Get all qualifications

export const getAdminQualifications = async () => {
    const response = await api.get("/admin/qualifications");

    return response.data;
};

// Get admin qualifications by type
// Includes inactive records

export const getAdminQualificationsByType = async (type) => {
    const response = await api.get(
        `/admin/qualifications/type/${type}`
    );

    return response.data;
};

// Create qualification

export const createQualification = async (qualificationData) => {
    const response = await api.post(
        "/admin/qualifications",
        qualificationData
    );

    return response.data;
};

// Update qualification

export const updateQualification = async (id, qualificationData) => {
    const response = await api.put(
        `/admin/qualifications/${id}`,
        qualificationData
    );

    return response.data;
};

// Delete qualification

export const deleteQualification = async (id) => {
    const response = await api.delete(
        `/admin/qualifications/${id}`
    );

    return response.data;
};

// =========================================
// DEFAULT EXPORT
// =========================================

const qualificationService = {
    getQualifications,
    getQualificationById,
    getAdminQualifications,
    getAdminQualificationsByType,
    createQualification,
    updateQualification,
    deleteQualification,
};

export default qualificationService;
