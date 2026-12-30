
import { Link } from "react-router";

import useAuth from "../../hooks/useAuth.js";

import "./DashboardAdmin.scss";

function DashboardAdmin() {

    const { usuario } = useAuth();

    return (
        <section className="dashboard-admin">
            <div className="dashboard-admin__bienvenida">
                <h1>¡Bienvenido/a, {usuario?.nombre}!</h1>

                <p>
                    Desde aquí puedes gestionar las mascotas y las solicitudes
                    de adopción de AdoptaPet.
                </p>
            </div>

            <div className="dashboard-admin__accesos">
                <Link
                    to="/admin/mascotas"
                    className="dashboard-admin__tarjeta"
                >
                    <h2>Gestionar mascotas</h2>
                    <p>
                        Añade nuevas mascotas, modifica sus datos y gestiona
                        su disponibilidad.
                    </p>
                    <span>Ir a mascotas →</span>
                </Link>

                <Link
                    to="/admin/solicitudes"
                    className="dashboard-admin__tarjeta"
                >
                    <h2>Gestionar solicitudes</h2>
                    <p>
                        Consulta las solicitudes de adopción y acepta o rechaza
                        las solicitudes pendientes.
                    </p>
                    <span>Ir a solicitudes →</span>
                </Link>
                <Link
                    to="/admin//usuarios"
                    className="dashboard-admin__tarjeta"
                >
                    <h2>Gestionar usuarios</h2>
                    <p>
                        Consulta los usuarios dados de alta y sus datos personales
                    </p>
                    <span>Ir a usuarios →</span>
                </Link>
            </div>
        </section>
    );
}

export default DashboardAdmin;


