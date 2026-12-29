
import api from "./api";

// =========================================
// GET PUBLIC PROJECTS
// =========================================

export const getProjects = async () => {
    const response = await api.get("/projects");
    return response.data;
};

// =========================================
// GET SINGLE PROJECT
// =========================================

export const getProjectById = async (id) => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
};

// =========================================
// GET ADMIN PROJECTS
// =========================================

export const getAdminProjects = async () => {
    const response = await api.get("/admin/projects");
    return response.data;
};

// =========================================
// CREATE PROJECT
// =========================================

export const createProject = async (formData) => {
    const response = await api.post(
        "/admin/projects",
        formData
    );

    return response.data;
};

// =========================================
// UPDATE PROJECT
// =========================================

export const updateProject = async (id, formData) => {
    const response = await api.put(
        `/admin/projects/${id}`,
        formData
    );

    return response.data;
};

// =========================================
// DELETE PROJECT
// =========================================

export const deleteProject = async (id) => {
    const response = await api.delete(
        `/admin/projects/${id}`
    );

    return response.data;
};

// =========================================
// DEFAULT EXPORT
// =========================================

const projectService = {
    getProjects,
    getProjectById,
    getAdminProjects,
    createProject,
    updateProject,
    deleteProject,
};

export default projectService;
