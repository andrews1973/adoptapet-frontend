
import { NavLink } from "react-router";

import "./SidebarAdmin.scss";

function SidebarAdmin() {
    return (
        <aside className="sidebar-admin">
            <nav className="sidebar-admin__nav">
                <NavLink to="/admin" end>Inicio</NavLink>
                <NavLink to="/admin/mascotas">Mascotas</NavLink>
                <NavLink to="/admin/solicitudes">Solicitudes</NavLink>
                <NavLink to="/admin/usuarios">Usuarios</NavLink>
                {/*<NavLink to="/admin/citas">Citas</NavLink>*/}
            </nav>
        </aside>
    );
}

export default SidebarAdmin;
