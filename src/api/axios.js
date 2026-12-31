import axios from "axios";
import { auth } from "../config/firebase.js";

// Creamos una instancia personalizada de Axios.
// Esta instancia será la encargada de comunicarse con nuestro backend.
// URL base del backend, configurada en el archivo .env.
// Por ejemplo: http://localhost:3000/api/v1
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// INTERCEPTOR DE PETICIONES:
// Se ejecuta automáticamente antes de enviar cada petición HTTP.
// Su función es añadir el token de Firebase cuando hay un usuario autenticado.
api.interceptors.request.use(async (config) => {

    // Recuperamos el usuario que tiene actualmente una sesión iniciada en Firebase Authentication.
    const usuarioFirebase = auth.currentUser;

    // Comprobamos si existe un usuario autenticado.
    // Solicitamos a Firebase su token de identificación (ID Token).
    // Este token permite al backend comprobar quién realiza la petición.
    if (usuarioFirebase) {
        const token = await usuarioFirebase.getIdToken();

        // Añadimos el token a la cabecera Authorization de la petición. Bearer indica el tipo de autorización utilizado.
        config.headers.Authorization = `Bearer ${token}`;
    }

    // Devolvemos la configuración modificada para que Axios pueda continuar y enviar la petición al backend.
    return config;
});

// Exportamos la instancia para utilizarla en nuestros servicios. Por ejemplo: mascota.service.js, usuario.service.js, etc.
export default api;