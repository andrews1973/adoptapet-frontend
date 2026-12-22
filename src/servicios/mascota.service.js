
// Obtiene el catálogo de mascotas desde el backend.
import api from "../api/axios.js";

// Obtiene una página del catálogo de mascotas aplicando filtros.
export const getMascotas = async (filtros = {}, paginacion = {}) => {
    const response = await api.get("/mascotas", {
        params: {
            ...filtros,
            pagina: paginacion.pagina ?? 1,
            limite: paginacion.limite ?? 9,
        },
    });

    return response.data;
};


// GET /api/v1/mascotas?especieId=1&sexo=hembra&tamano=mediano&edadMin=1&edadMax=5&pagina=1&limite=9