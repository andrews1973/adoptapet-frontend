// Formatea una fecha en formato local español.
const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString("es-ES");
};

export default formatearFecha;
