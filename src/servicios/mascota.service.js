
// Obtiene el catálogo de mascotas desde el backend.
import api from "../api/axios.js";

// Obtiene una página del catálogo de mascotas pero aplicando filtros.
// Ahora recibimos dos objetos
// GET /api/v1/mascotas?especieId=2&sexo=hembra&pagina=1&limite=9
export const getMascotas = async (filtros = {}, paginacion = {}) => {
    const response = await api.get("/mascotas", {
        params: {
            ...filtros, // Esto incorpora todos los filtros dentro del objeto params de Axios
            pagina: paginacion.pagina ?? 1,
            limite: paginacion.limite ?? 9,
        },
    });

    return response.data;
};
// GET /api/v1/mascotas?especieId=1&sexo=hembra&tamano=mediano&edadMin=1&edadMax=5&pagina=1&limite=9

// Obtiene una mascota concreta mediante su ID.
export const getMascotaById = async (id) => {
    const response = await api.get(`/mascotas/${id}`);

    return response.data;
};