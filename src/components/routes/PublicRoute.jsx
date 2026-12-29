import { Navigate, Outlet } from "react-router";

import useAuth from "../../hooks/useAuth.js";

const PublicRoute = () => {
    const { autenticado, cargando } = useAuth();

    // Esperamos a comprobar el estado de autenticación.
    if (cargando) {
        return <p>Comprobando sesión...</p>;
    }

    // Si ya está autenticado, redirigimos al inicio.
    if (autenticado) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default PublicRoute;
