// Convierte el estado de una mascota a un texto legible.
const formatearEstadoMascota = (estado) => {
    const estados = {
        disponible: "Disponible",
        adoptada: "Adoptada",
        inactiva: "Inactiva",
    };

    return estados[estado] || estado;
};

export default formatearEstadoMascota;
