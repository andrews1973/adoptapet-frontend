// Calcula la edad a partir de una fecha de nacimiento.
const calcularEdad = (fechaNacimiento) => {
    if (!fechaNacimiento) {
        return "Edad desconocida";
    }

    // Extraemos año, mes y día para evitar problemas de zona horaria.
    const [anio, mes, dia] = fechaNacimiento.split("T")[0].split("-").map(Number);

    const nacimiento = new Date(anio, mes - 1, dia);
    const hoy = new Date();

    let anios = hoy.getFullYear() - nacimiento.getFullYear();
    let meses = hoy.getMonth() - nacimiento.getMonth();

    // Ajustamos si todavía no ha llegado el día del cumpleaños.
    if (hoy.getDate() < nacimiento.getDate()) {
        meses--;
    }

    if (meses < 0) {
        anios--;
        meses += 12;
    }

    if (anios > 0) {
        return meses > 0
            ? `${anios} años y ${meses} meses`
            : `${anios} ${anios === 1 ? "año" : "años"}`;
    }

    return meses > 0
        ? `${meses} ${meses === 1 ? "mes" : "meses"}`
        : "Menos de un mes";
};

export default calcularEdad;