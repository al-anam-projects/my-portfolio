import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

// ========================================
// LAYOUTS
// ========================================

import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

// ========================================
// USER PAGES
// ========================================

import Home from "./pages/user/Home";

// ========================================
// ADMIN PAGES
// ========================================

import Login from "./pages/admin/Login/Login";
import Dashboard from "./pages/admin/Dashboard/Dashboard";

import HeroAdmin from "./pages/admin/AdminHero/AdminHero";
import AboutAdmin from "./pages/admin/AdminAbout/AdminAbout";

// ========================================
// APP ROUTES
// ========================================

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* PUBLIC PORTFOLIO WEBSITE */}
                <Route element={<UserLayout />}>
                    <Route
                        path="/"
                        element={<Home />}
                    />
                </Route>

                {/* ADMIN LOGIN */}
                <Route
                    path="/admin/login"
                    element={<Login />}
                />

                {/* ADMIN PANEL */}
                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >
                    {/* DEFAULT ADMIN REDIRECT */}
                    <Route
                        index
                        element={
                            <Navigate
                                to="dashboard"
                                replace
                            />
                        }
                    />

                    {/* DASHBOARD */}
                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />

                    {/* HERO SECTION EDITOR */}
                    <Route
                        path="hero"
                        element={<HeroAdmin />}
                    />

                    {/* ABOUT SECTION EDITOR */}
                    <Route
                        path="about"
                        element={<AboutAdmin />}
                    />

                </Route>

                {/* UNKNOWN ROUTES */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;