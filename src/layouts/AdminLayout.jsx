
import { Outlet, useNavigate } from "react-router";
import NavBarAdmin from "../components/admin/NavBarAdmin.jsx";
import SidebarAdmin from "../components/admin/SidebarAdmin.jsx";
import useAuth from "../hooks/useAuth.js";

import "./AdminLayout.scss";

function AdminLayout() {

    const { cerrarSesion } = useAuth();
    const navigate = useNavigate();

    // Cerramos la sesión y volvemos al login.
    const handleLogout = async () => {
        await cerrarSesion();
        navigate("/login", { replace: true });
    };

    return (
        <div className="admin-layout">
            <NavBarAdmin onLogout={handleLogout} />

            <div className="admin-layout__contenido">
                <SidebarAdmin />

                <main className="admin-layout__main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
