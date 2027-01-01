
import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../config/firebase.js";
import {
    obtenerPerfilUsuario,
    cerrarSesionFirebase
} from "../servicios/auth.service.js";

// Crear el contexto para compartir la información de autenticación.
// Context permite compartir información entre componentes sin tener que pasarla manualmente por cada nivel.
// Coordina la autenticación de Firebase con el perfil y el rol del usuario almacenados en PostgreSQL.
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

// Provider que proporciona los datos de autenticación a sus componentes hijos, Proporciona usuario, autenticación y funciones.
export const AuthProvider = ({ children }) => {

    // Estados globales de autenticación.
    const [usuario, setUsuario] = useState(null); // Guarda el perfil obtenido de PostgreSQL.
    const [cargando, setCargando] = useState(true);
    const [autenticado, setAutenticado] = useState(false); // Indica si tenemos un perfil autenticado.

    // Obtener el perfil del usuario desde nuestro backend.
    const cargarPerfil = async (usuarioFirebase) => {
        try {
            const token = await usuarioFirebase.getIdToken();

            const respuesta = await obtenerPerfilUsuario(token); // guardamos en respuesta el perfil del usuario 

            setUsuario(respuesta.usuario); // guardamos el perfil del usuario en el estado usuario de React
            setAutenticado(true);

            return respuesta.usuario;

        } catch (error) {
            // Si no tiene perfil o falla la consulta, se considera no autenticado.
            if (error.response?.status !== 403) {
                console.error("Error al obtener el perfil:", error);
            }

            setUsuario(null);
            setAutenticado(false);
            return null;
        }
    };

    // Volver a consultar el perfil del usuario que tiene la sesión abierta.
    const recargarPerfil = async () => {
        const usuarioFirebase = auth.currentUser;

        if (!usuarioFirebase) {
            setUsuario(null);
            setAutenticado(false);
            return null;
        }

        return await cargarPerfil(usuarioFirebase);
    };

    // Escuchar los cambios de sesión de Firebase al montar el Provider.
    useEffect(() => {
        const cancelarSuscripcion = onAuthStateChanged(
            auth,
            async (usuarioFirebase) => {

                if (usuarioFirebase) {
                    await cargarPerfil(usuarioFirebase);
                } else {
                    setUsuario(null);
                    setAutenticado(false);
                }

                setCargando(false);
            }
        );

        // Dejar de escuchar los cambios al desmontar el Provider.
        return () => cancelarSuscripcion();

    }, []);

    // Cerrar la sesión y limpiar los estados de autenticación.
    const cerrarSesion = async () => {
        await cerrarSesionFirebase();

        setUsuario(null);
        setAutenticado(false);
    };

    // Compartir los estados y funciones con todos los componentes hijos.
    return (
        <AuthContext.Provider
            value={{
                usuario,
                cargando,
                autenticado,
                cerrarSesion,
                recargarPerfil
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

