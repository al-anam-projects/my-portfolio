
import api from "./api";

// =========================================
// PUBLIC APIs
// =========================================

export const getExperiences = async () => {
    const response = await api.get("/experiences");
    return response.data;
};

export const getExperienceById = async (id) => {
    const response = await api.get(`/experiences/${id}`);
    return response.data;
};

// =========================================
// ADMIN APIs
// =========================================

export const getAdminExperiences = async () => {
    const response = await api.get("/admin/experiences");
    return response.data;
};

export const getAdminExperienceById = async (id) => {
    const response = await api.get(`/admin/experiences/${id}`);
    return response.data;
};

export const createExperience = async (experienceData) => {
    const response = await api.post(
        "/admin/experiences",
        experienceData
    );
    return response.data;
};

export const updateExperience = async (id, experienceData) => {
    const response = await api.put(
        `/admin/experiences/${id}`,
        experienceData
    );
    return response.data;
};

export const deleteExperience = async (id) => {
    const response = await api.delete(
        `/admin/experiences/${id}`
    );
    return response.data;
};

// =========================================
// SERVICE OBJECT
// =========================================

const experienceService = {
    getExperiences,
    getExperienceById,
    getAdminExperiences,
    getAdminExperienceById,
    createExperience,
    updateExperience,
    deleteExperience,
};

export default experienceService;
