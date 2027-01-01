// Devuelve el mensaje de error enviado por el backend o uno por defecto.
const obtenerMensajeError = (error, mensajePorDefecto) => {
    return error.response?.data?.msg || mensajePorDefecto;
};

export default obtenerMensajeError;
