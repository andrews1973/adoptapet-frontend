
import { Outlet } from "react-router";
import NavBarAdmin from "../components/admin/NavBarAdmin.jsx";
import SidebarAdmin from "../components/admin/SidebarAdmin.jsx";

function AdminLayout() {
    return (
        <div className="admin-layout">
            <NavBarAdmin />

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