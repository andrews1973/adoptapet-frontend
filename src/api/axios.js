
import axios from "axios";
import { auth } from "../config/firebase.js";

// Creamos una instancia de Axios.
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Añadimos automáticamente el token de Firebase a las peticiones.
api.interceptors.request.use(async (config) => {
    const usuarioFirebase = auth.currentUser;

    if (usuarioFirebase) {
        const token = await usuarioFirebase.getIdToken();

        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;

/*
- axios.create(): crea una instancia configurada de Axios.
- baseURL: establece la dirección base de nuestra API.
- headers: indica que, por defecto, enviaremos datos JSON.
- import.meta.env.VITE_API_URL: obtiene la URL desde las variables de entorno de Vite.

*/
