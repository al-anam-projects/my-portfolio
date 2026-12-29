
import { Outlet, useNavigate } from "react-router-dom";

import Sidebar from "../components/admin/Sidebar/Sidebar";
import Topbar from "../components/admin/Topbar/Topbar";
import authService from "../services/authService";

import styles from "./AdminLayout.module.css";

function AdminLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        authService.logout();
        navigate("/admin/login", { replace: true });
    };

    return (
        <div className={styles.adminLayout}>
            <Sidebar onLogout={handleLogout} />

            <div className={styles.mainArea}>
                <Topbar />

                <main className={styles.pageContent}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
