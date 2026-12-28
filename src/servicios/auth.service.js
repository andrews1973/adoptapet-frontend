
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";

import { auth } from "../config/firebase.js";
import api from "../api/axios.js";

// Proveedor de autenticación de Google.
const proveedorGoogle = new GoogleAuthProvider();

// Registrar un usuario en Firebase.
export const registrarEnFirebase = async (email, password) => {
    const credenciales = await createUserWithEmailAndPassword(
        auth,
        email,
        password
    );

    return credenciales.user;
};

// Registrar el perfil del usuario en PostgreSQL.
export const registrarPerfil = async (datosUsuario, token) => {
    const respuesta = await api.post(
        "/usuarios/registro",
        datosUsuario,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return respuesta.data;
};

// Iniciar sesión con Firebase.
export const iniciarSesionFirebase = async (email, password) => {
    const credenciales = await signInWithEmailAndPassword(
        auth,
        email,
        password
    );

    return credenciales.user;
};

// Iniciar sesión con Google mediante Firebase.
export const iniciarSesionGoogleFirebase = async () => {
    const credenciales = await signInWithPopup(
        auth,
        proveedorGoogle
    );

    return credenciales.user;
};

// Obtener el perfil del usuario desde PostgreSQL.
export const obtenerPerfilUsuario = async (token) => {
    const respuesta = await api.get(
        "/usuarios/perfil",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return respuesta.data;
};

// Cerrar sesión en Firebase.
export const cerrarSesionFirebase = async () => {
    await signOut(auth);
};


/*
- registrarEnFirebase: crea una cuenta con correo y contraseña.
- iniciarSesionFirebase: autentica a un usuario existente.
- iniciarSesionGoogleFirebase: autentica mediante una cuenta de Google.
- cerrarSesionFirebase: cierra su sesión.
1. registrarEnFirebase() crea la cuenta.
2. Obtenemos el usuario de Firebase.
3. Solicitamos su token mediante user.getIdToken().
4. registrarPerfil() envía los datos a PostgreSQL con ese token.
5. El backend verifica el token y crea el perfil con rol usuario.
*/
