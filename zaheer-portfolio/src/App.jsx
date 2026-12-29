
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/user/Home";

// =========================================
// ADMIN PAGES
// =========================================

import Login from "./pages/admin/Login/Login";
import Dashboard from "./pages/admin/Dashboard/Dashboard";

import HeroAdmin from "./pages/admin/AdminHero/AdminHero";
import AboutAdmin from "./pages/admin/AdminAbout/AdminAbout";
import AdminSkills from "./pages/admin/AdimSkills/AdminSkills";
import AdminProjects from "./pages/admin/AdminProjects/AdminProjects";
import AdminQualifications from "./pages/admin/Qualification/Qualification";
import AdminExperience from "./pages/admin/AdminExperience/AdminExperience";

import AdminContact from "./pages/admin/Contact/Contact";
import AdminMessages from "./pages/admin/Message/Message";

// =========================================
// SERVICES
// =========================================

import authService from "./services/authService";

// =========================================
// APP
// =========================================

function App() {
    const isAuthenticated = authService.isAuthenticated();

    return (
        <BrowserRouter>
            <Routes>

                {/* =====================================
                    PUBLIC WEBSITE
                ===================================== */}

                <Route element={<UserLayout />}>
                    <Route
                        path="/"
                        element={<Home />}
                    />
                </Route>

                {/* =====================================
                    ADMIN LOGIN
                ===================================== */}

                <Route
                    path="/admin/login"
                    element={
                        isAuthenticated
                            ? <Navigate to="/admin/dashboard" replace />
                            : <Login />
                    }
                />

                {/* =====================================
                    PROTECTED ADMIN PANEL
                ===================================== */}

                <Route
                    path="/admin"
                    element={
                        isAuthenticated
                            ? <AdminLayout />
                            : <Navigate to="/admin/login" replace />
                    }
                >

                    {/* DEFAULT ADMIN ROUTE */}

                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    {/* DASHBOARD */}

                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />

                    {/* PORTFOLIO - HERO */}

                    <Route
                        path="hero"
                        element={<HeroAdmin />}
                    />

                    {/* PORTFOLIO - ABOUT */}

                    <Route
                        path="about"
                        element={<AboutAdmin />}
                    />

                    {/* PORTFOLIO - SKILLS */}

                    <Route
                        path="skills"
                        element={<AdminSkills />}
                    />

                    {/* PORTFOLIO - PROJECTS */}

                    <Route
                        path="projects"
                        element={<AdminProjects />}
                    />

                    {/* PORTFOLIO - EDUCATION & CERTIFICATIONS */}

                    <Route
                        path="qualifications"
                        element={<AdminQualifications />}
                    />

                    {/* PORTFOLIO - EXPERIENCE */}

                    <Route
                        path="experience"
                        element={<AdminExperience />}
                    />

                    {/* CONTACT DETAILS */}

                    <Route
                        path="contact"
                        element={<AdminContact />}
                    />

                    {/* VISITOR MESSAGES */}

                    <Route
                        path="messages"
                        element={<AdminMessages />}
                    />

                </Route>

                {/* =====================================
                    ALL UNKNOWN ROUTES
                ===================================== */}

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
