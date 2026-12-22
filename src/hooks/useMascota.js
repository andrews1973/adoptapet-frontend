
import { useEffect, useState } from "react";
import { getMascotaById } from "../servicios/mascota.service.js";

// Hook para obtener una mascota por su ID.
const useMascota = (id) => {
    const [mascota, setMascota] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarMascota = async () => {
            try {
                setCargando(true);
                setError(null);

                const data = await getMascotaById(id);

                setMascota(data.mascota);
            } catch (error) {
                console.error("Error cargando la mascota:", error);
                setError("No se ha podido cargar la información de la mascota.");
            } finally {
                setCargando(false);
            }
        };

        cargarMascota();
    }, [id]);

    return {
        mascota,
        cargando,
        error,
    };
};
// Esto es importante: el hook devuelve un objeto con los valores que necesita el componente. 
// No devuelve JSX ni dibuja nada
export default useMascota;
