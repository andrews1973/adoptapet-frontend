import axios from "axios";

// Creamos una instancia de Axios.
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;

/*
- axios.create(): crea una instancia configurada de Axios.
- baseURL: establece la dirección base de nuestra API.
- headers: indica que, por defecto, enviaremos datos JSON.
- import.meta.env.VITE_API_URL: obtiene la URL desde las variables de entorno de Vite.

*/