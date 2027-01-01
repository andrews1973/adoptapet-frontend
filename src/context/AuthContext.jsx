
import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../config/firebase.js";
import {
    obtenerPerfilUsuario,
    cerrarSesionFirebase
} from "../servicios/auth.service.js";

// Creamos el contexto de autenticación.
// El contexto y el provider conviven en este archivo de forma intencionada.
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

// Proveedor del contexto de autenticación.
export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [autenticado, setAutenticado] = useState(false);

    // Recuperar el perfil del usuario desde PostgreSQL.
    const cargarPerfil = async (usuarioFirebase) => {
        try {
            const token = await usuarioFirebase.getIdToken();

            const respuesta = await obtenerPerfilUsuario(token);

            setUsuario(respuesta.usuario);
            setAutenticado(true);

            return respuesta.usuario;

        } catch (error) {
            // Un 403 puede indicar que el usuario todavía no tiene perfil.
            if (error.response?.status !== 403) {
                console.error("Error al obtener el perfil:", error);
            }

            setUsuario(null);
            setAutenticado(false);
            return null;
        }
    };

    // Recargar el perfil del usuario autenticado.
    const recargarPerfil = async () => {
        const usuarioFirebase = auth.currentUser;

        if (!usuarioFirebase) {
            setUsuario(null);
            setAutenticado(false);
            return null;
        }

        return await cargarPerfil(usuarioFirebase);
    };

    useEffect(() => {
        // Escuchamos los cambios de autenticación de Firebase.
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

        // Cancelamos la suscripción al desmontar el componente.
        return () => cancelarSuscripcion();

    }, []);

    // Cerrar la sesión del usuario.
    const cerrarSesion = async () => {
        await cerrarSesionFirebase();

        setUsuario(null);
        setAutenticado(false);
    };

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
