// Convierte el estado de una solicitud a un texto legible.
const formatearEstadoSolicitud = (estado) => {
    const estados = {
        pendiente: "Pendiente",
        aceptada: "Aceptada",
        rechazada: "Rechazada",
        cancelada: "Cancelada",
    };

    return estados[estado] || estado;
};

export default formatearEstadoSolicitud;
