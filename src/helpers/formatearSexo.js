// Convierte el sexo de una mascota a un texto legible.
const formatearSexo = (sexo) => {
    const sexos = {
        macho: "Macho",
        hembra: "Hembra",
    };

    return sexos[sexo] || sexo;
};

export default formatearSexo;
