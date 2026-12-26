
// Servicio	Comunicación con APIs 
// Obtiene el catálogo de mascotas desde el backend.
import api from "../api/axios.js";

// Obtiene una página del catálogo de mascotas pero aplicando filtros.
// recibimos dos objetos todos los filtros y paginacion con pagina y limite
// GET /api/v1/mascotas?especieId=1&sexo=hembra&tamano=mediano&edadMin=1&edadMax=5&pagina=1&limite=9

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

// Obtener una mascota por su ID.
export const getMascotaById = async (id) => {
    const response = await api.get(`/mascotas/${id}`);
    return response.data;
};

// Crear una mascota.
export const crearMascota = async (datosMascota) => {
    const formData = new FormData();

    Object.entries(datosMascota).forEach(([campo, valor]) => {
        if (valor !== undefined && valor !== null) {
            formData.append(campo, valor);
        }
    });

    const response = await api.post("/mascotas", formData);
    return response.data;
};

// Actualizar una mascota.
export const actualizarMascota = async (id, datosMascota) => {
    const formData = new FormData();

    Object.entries(datosMascota).forEach(([campo, valor]) => {
        if (valor !== undefined && valor !== null) {
            formData.append(campo, valor);
        }
    });

    const response = await api.put(`/mascotas/${id}`, formData);
    return response.data;
};

// Dar de baja una mascota (baja lógica).
export const eliminarMascota = async (id) => {
    const response = await api.delete(`/mascotas/${id}`);
    return response.data;
};

// Obtener mascotas para administración.
export const getMascotasAdmin = async (filtros = {}, paginacion = {}) => {
    const response = await api.get("/mascotas/admin", {
        params: {
            ...filtros,
            pagina: paginacion.pagina ?? 1,
            limite: paginacion.limite ?? 9,
        },
    });

    return response.data;
};
