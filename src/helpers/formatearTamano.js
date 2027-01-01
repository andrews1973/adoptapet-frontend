// Convierte el tamaño de una mascota a un texto legible.
const formatearTamano = (tamano) => {
    const tamanos = {
        pequeno: "Pequeño",
        mediano: "Mediano",
        grande: "Grande",
    };

    return tamanos[tamano] || tamano;
};

export default formatearTamano;
