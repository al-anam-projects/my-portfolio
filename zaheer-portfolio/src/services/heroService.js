

import api from "./api";

// =============================================
// HERO SERVICE
// Base URL comes from api.js (.env)
// =============================================

const heroService = {
    // =========================================
    // PUBLIC - GET HERO CONTENT
    // =========================================

    getPublicHero: async () => {
        const response = await api.get("/hero");
        return response.data;
    },

    // =========================================
    // ADMIN - GET HERO CONTENT
    // =========================================

    getAdminHero: async () => {
        const response = await api.get("/admin/hero");
        return response.data;
    },

    // =========================================
    // ADMIN - UPDATE HERO CONTENT
    // =========================================

    updateHero: async (heroData) => {
        const response = await api.put("/admin/hero", heroData);
        return response.data;
    },
};

// =============================================
// NAMED EXPORTS
// =============================================

export const getPublicHero = heroService.getPublicHero;
export const getAdminHero = heroService.getAdminHero;
export const updateHero = heroService.updateHero;

// =============================================
// DEFAULT EXPORT
// =============================================

export default heroService;
