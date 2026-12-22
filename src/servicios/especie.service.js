
// Servicio	Comunicación con APIs o servicios externos. Obtiene las especies desde el backend.
import api from "../api/axios.js";

// Obtiene todas las especies disponibles.
export const getEspecies = async () => {
    const response = await api.get("/especies"); // GET /api/v1/especies

    return response.data;
};
