
import { Navigate } from "react-router";
import useAuth from "../../hooks/useAuth.js";

// Comprobar si el usuario está autenticado.
const PrivateRoute = ({ children }) => {
    const { autenticado, cargando } = useAuth();

    // Esperamos a que Firebase compruebe la sesión.
    if (cargando) {
        return <p>Comprobando sesión...</p>;
    }

    // Si no está autenticado, redirigimos al login.
    if (!autenticado) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default PrivateRoute;
