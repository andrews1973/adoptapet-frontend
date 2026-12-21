// Obtiene el catálogo de mascotas desde el backend.
import api from "../api/axios.js";

// Realiza una petición GET a /mascotas. y devuelve los datos recibidos: http://localhost:3000/api/v1/mascotas
export const getMascotas = async () => {
    const response = await api.get("/mascotas");
    console.log(response);
    return response.data;
};