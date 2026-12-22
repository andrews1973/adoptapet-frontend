
import { useState } from "react";

// Hook genérico para gestionar formularios.
const useForm = (valoresIniciales = {}) => {
    const [valores, setValores] = useState(valoresIniciales);

    // Actualiza el campo que ha cambiado.
    const handleChange = (e) => {
        const { name, value } = e.target;

        setValores((valoresAnteriores) => ({
            ...valoresAnteriores,
            [name]: value,
        }));
    };

    // Permite actualizar los valores del formulario.
    const setForm = (nuevosValores) => {
        setValores(nuevosValores);
    };

    // Recupera los valores iniciales.
    const resetForm = () => {
        setValores(valoresIniciales);
    };

    return {
        valores,
        handleChange,
        setForm,
        resetForm,
    };
};

export default useForm;
