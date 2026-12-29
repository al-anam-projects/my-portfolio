import api from "./api";

const getPublicSkills = async () => {
    const response = await api.get("/skills");
    return response.data;
};

const getAdminSkills = async () => {
    const response = await api.get("/admin/skills");
    return response.data;
};

const updateSkills = async (skillsData) => {
    const response = await api.put("/admin/skills", skillsData);
    return response.data;
};

const skillsService = {
    getPublicSkills,
    getAdminSkills,
    updateSkills,
};

export default skillsService;