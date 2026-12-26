
import { Link } from "react-router";
import "./SidebarAdmin.scss";
function SidebarAdmin() {
    return (
        <aside className="sidebar-admin">
            <nav className="sidebar-admin__nav">
                <Link to="/admin">Inicio</Link>
                <Link to="/admin/mascotas">Mascotas</Link>
                <Link to="/admin/solicitudes">Solicitudes</Link>
                {/*<Link to="/admin/citas">Citas</Link>*/}
            </nav>
        </aside>
    );
}

export default SidebarAdmin;
