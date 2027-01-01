import { useEffect, useState } from "react";
import { getMascotaById } from "../servicios/mascota.service.js";
import obtenerMensajeError from "../helpers/obtenerMensajeError.js";

// Hook personalizado para obtener una mascota del backend mediante su ID.
const useMascota = (id) => {

    // Estado que almacena los datos de la mascota.
    const [mascota, setMascota] = useState(null);

    // Indica si estamos esperando la respuesta del backend.
    const [cargando, setCargando] = useState(true);

    // Almacena un mensaje si ocurre algún error durante la petición.
    const [error, setError] = useState("");

    // Ejecutamos el efecto cuando se monta el componente o cambia el ID.
    useEffect(() => {

        // Función asíncrona encargada de consultar la mascota.
        const cargarMascota = async () => {
            try {
                // Activamos el indicador de carga y limpiamos errores anteriores.
                setCargando(true);
                setError("");

                // Solicitamos al backend la mascota correspondiente al ID.
                const data = await getMascotaById(id);

                // Guardamos los datos de la mascota en el estado.
                setMascota(data.mascota);

            } catch (error) {
                // Mostramos el error en consola para facilitar su diagnóstico.
                console.error("Error cargando la mascota:", error);

                // Guardamos un mensaje para mostrarlo en la interfaz.
                setError(
                    obtenerMensajeError(
                        error,
                        "No se ha podido cargar la información de la mascota."
                    )
                );

            } finally {
                // Desactivamos la carga tanto si la petición funciona como si falla.
                setCargando(false);
            }
        };

        // Ejecutamos la función para iniciar la petición.
        cargarMascota();

    }, [id]); // Se vuelve a ejecutar cuando cambia el identificador de la mascota.

    // Devolvemos un objeto con los estados que necesita el componente.
    // (un hook no devuelve JSX ni se encarga de dibujar la interfaz).
    return {
        mascota,
        cargando,
        error,
    };
};

export default useMascota;
