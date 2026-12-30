import api from "../api/axios.js";

// Obtener los usuarios registrados para administración.
// GET /api/v1/usuarios/admin?pagina=1&limite=10
export const getUsuariosAdmin = async (paginacion = {}) => {
    const response = await api.get("/usuarios/admin", {
        params: {
            pagina: paginacion.pagina ?? 1,
            limite: paginacion.limite ?? 10,
        },
    });

    return response.data;
};
