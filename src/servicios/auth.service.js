// Funciones de Firebase para registrar, iniciar y cerrar sesión.
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";

import { auth } from "../config/firebase.js";
import api from "../api/axios.js";

// Creamos el proveedor de autenticación de Google.
const proveedorGoogle = new GoogleAuthProvider();

// Registrar un usuario en Firebase con correo y contraseña.
export const registrarEnFirebase = async (email, password) => {
    const credenciales = await createUserWithEmailAndPassword(
        auth,
        email,
        password
    );

    // Devolvemos el usuario creado en Firebase.
    return credenciales.user;
};

// Registrar el perfil del usuario en PostgreSQL.
export const registrarPerfil = async (datosUsuario, token) => {
    const respuesta = await api.post(
        "/usuarios/registro", // Ruta del backend.
        datosUsuario,         // Datos que queremos guardar.
        {
            headers: {
                // Enviamos el token para que el backend identifique al usuario.
                Authorization: `Bearer ${token}`
            }
        }
    );

    // Devolvemos los datos recibidos del backend.
    return respuesta.data;
};

// Iniciar sesión con correo y contraseña mediante Firebase.
export const iniciarSesionFirebase = async (email, password) => {
    const credenciales = await signInWithEmailAndPassword(
        auth,
        email,
        password
    );

    // Devolvemos el usuario autenticado.
    return credenciales.user;
};

// Iniciar sesión con Google mediante una ventana emergente.
export const iniciarSesionGoogleFirebase = async () => {
    const credenciales = await signInWithPopup(
        auth,
        proveedorGoogle
    );

    // Devolvemos el usuario autenticado.
    return credenciales.user;
};

// Obtener el perfil del usuario desde PostgreSQL.
export const obtenerPerfilUsuario = async (token) => {
    const respuesta = await api.get(
        "/usuarios/perfil", // Ruta del backend.
        {
            headers: {
                // Enviamos el token para verificar la identidad.
                Authorization: `Bearer ${token}`
            }
        }
    );

    // Devolvemos los datos del perfil.
    return respuesta.data;
};

// Cerrar la sesión del usuario en Firebase.
export const cerrarSesionFirebase = async () => {
    await signOut(auth);
};


/*
- registrarEnFirebase: crea una cuenta con correo y contraseña.
- iniciarSesionFirebase: autentica a un usuario existente.
- iniciarSesionGoogleFirebase: autentica mediante una cuenta de Google.
- cerrarSesionFirebase: cierra su sesión.

Proceso de registro:
1. registrarEnFirebase() crea la cuenta.
2. Obtenemos el usuario de Firebase.
3. Solicitamos su token mediante user.getIdToken().
4. registrarPerfil() envía los datos a PostgreSQL con ese token.
5. El backend verifica el token y crea el perfil con rol usuario.

login
1. El usuario introduce su correo y contraseña en el formulario de Login.
2. El componente Login llama a iniciarSesionFirebase().
3. Firebase comprueba las credenciales.
4. Si son correctas, devuelve las credenciales del usuario.
5. Nosotros devolvemos credenciales.user.
6. El componente Login puede obtener el token y recuperar el perfil de PostgreSQL.

obtener perfil de usuario
1. Firebase proporciona el token de identificación.
2. El frontend llama a obtenerPerfilUsuario(token).
3. Axios realiza una petición GET a /usuarios/perfil.
4. Envía el token en la cabecera Authorization.
5. El backend verifica el token.
6. El backend busca al usuario en PostgreSQL.
7. Devuelve su perfil.
8. React guarda el perfil mediante setUsuario().

- auth.service.js: contiene las funciones que se comunican con Firebase y el backend.
- Login.jsx y Registro.jsx: contienen la lógica de los formularios y llaman a los servicios.
- AuthContext.jsx: mantiene el estado global de autenticación y el perfil del usuario.
- Backend: verifica los tokens y consulta o modifica los datos en PostgreSQL.
*/
