import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

// Hook personalizado para acceder al contexto de autenticación desde cualquier componente.
// evita tener que escribir useContext(AuthContext) repetidamente en cada componente.
const useAuth = () => {

    // Recuperamos los datos y funciones que proporciona AuthContext.
    const contexto = useContext(AuthContext);

    // Comprobamos que el hook se esté utilizando dentro de un AuthProvider.
    // Si no es así, lanzamos un error para detectar el problema.
    if (!contexto) {
        throw new Error(
            "useAuth debe utilizarse dentro de un AuthProvider"
        );
    }

    // Devolvemos el contexto con los datos y funciones de autenticación.
    return contexto;
};

export default useAuth;