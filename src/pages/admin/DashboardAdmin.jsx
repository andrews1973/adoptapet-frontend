
import useAuth from "../../hooks/useAuth.js";

function DashboardAdmin() {

    const { usuario } = useAuth();

    return (
        <section>
            <h2>¡Bienvenido/a, {usuario?.nombre}!</h2>
            <p>
                Desde aquí puedes gestionar las mascotas y las solicitudes
                de adopción de AdoptaPet.
            </p>
        </section>
    );
}

export default DashboardAdmin;
