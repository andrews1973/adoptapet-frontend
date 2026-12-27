
import api from "../api/axios.js";

// Crear una solicitud de adopción.
export const crearSolicitud = async (mascotaId, mensaje) => {
    const respuesta = await api.post(`/solicitudes/mascotas/${mascotaId}`, {
        mensaje,
    });

    return respuesta.data;
};

// Obtener las solicitudes del usuario autenticado.
export const obtenerMisSolicitudes = async () => {
    const respuesta = await api.get("/solicitudes/mis-solicitudes");

    return respuesta.data;
};

// Obtener todas las solicitudes para administración.
export const obtenerSolicitudesAdmin = async () => {
    const respuesta = await api.get("/solicitudes/admin");

    return respuesta.data;
};

// Aceptar o rechazar una solicitud.
export const actualizarEstadoSolicitud = async (id, estado) => {
    const respuesta = await api.patch(`/solicitudes/${id}/estado`, {
        estado,
    });

    return respuesta.data;
};

// Cancelar una solicitud de adopción.
export const cancelarSolicitud = async (id) => {
    const respuesta = await api.patch(`/solicitudes/${id}/cancelar`);

    return respuesta.data;
};