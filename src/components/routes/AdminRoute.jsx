import { Navigate, Outlet } from "react-router";

import useAuth from "../../hooks/useAuth.js";

// Comprobar si el usuario está autenticado y tiene permisos de administrador.
const AdminRoute = () => {
    const { usuario, cargando, autenticado } = useAuth();

    // Esperamos a que Firebase compruebe la sesión.
    if (cargando) {
        return <p>Comprobando permisos...</p>;
    }

    // Si no está autenticado, redirigimos al login.
    if (!autenticado) {
        return <Navigate to="/login" replace />;
    }

    // Si no es administrador, redirigimos al catálogo.
    if (usuario?.rol !== "admin") {
        return <Navigate to="/" replace />;
    }

    // Si cumple las condiciones, mostramos la ruta hija.
    return <Outlet />;
};

export default AdminRoute;
