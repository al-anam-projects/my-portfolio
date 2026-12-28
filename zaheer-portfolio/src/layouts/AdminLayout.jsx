
import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/admin/Sidebar/Sidebar";
import Topbar from "../components/admin/Topbar/Topbar";
import styles from "./AdminLayout.module.css";

function AdminLayout() {
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        navigate("/admin/login", { replace: true });
    };

    return (
        <div className={styles.adminLayout}>
            <Sidebar
                collapsed={collapsed}
                onToggleCollapse={() => setCollapsed((value) => !value)}
                onLogout={handleLogout}
            />

            <div
                className={`${styles.mainArea} ${
                    collapsed ? styles.mainAreaCollapsed : ""
                }`}
            >
                <Topbar />

                <main className={styles.pageContent}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
