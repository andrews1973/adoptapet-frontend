
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

// Hook para acceder al contexto de autenticación.
const useAuth = () => {
    const contexto = useContext(AuthContext);

    if (!contexto) {
        throw new Error(
            "useAuth debe utilizarse dentro de un AuthProvider"
        );
    }

    return contexto;
};

export default useAuth;
// antes const { usuario, autenticado } = useContext(AuthContext);
// ahora const { usuario, autenticado } = useAuth();
// Devuelve el contexto, Recupera los valores que compartimos desde AuthProvider
// se evita utilizar el hook accidentalmente fuera del proveedor