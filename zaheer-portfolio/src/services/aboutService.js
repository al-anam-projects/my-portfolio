import api from "./api";

const aboutService = {

    // Public website - Get About content
    getPublicAbout: async () => {
        const response = await api.get("/about");
        return response.data;
    },

    // Admin - Get About content
    getAdminAbout: async () => {
        const response = await api.get("/admin/about");
        return response.data;
    },

    // Admin - Update About content
    updateAbout: async (aboutData) => {
        const response = await api.put("/admin/about", aboutData);
        return response.data;
    },

};

export const getPublicAbout = aboutService.getPublicAbout;
export const getAdminAbout = aboutService.getAdminAbout;
export const updateAbout = aboutService.updateAbout;

export default aboutService;