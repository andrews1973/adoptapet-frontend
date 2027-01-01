import { useEffect, useRef } from "react";
import "./Toast.scss";

// Componente reutilizable para mostrar mensajes temporales.
//
function Toast({
    mensaje,
    tipo = "exito", // Tipo de mensaje por defecto para el css principalmente y accesibilidad.
    onCerrar, // Función que se ejecuta al cerrar el Toast
    duracion = 4000 // Tiempo visible en milisegundos (4 segundos).
}) {

    // Guardamos la referencia para no reiniciar el temporizador
    // si el componente padre se vuelve a renderizar.
    const onCerrarRef = useRef(onCerrar);

    useEffect(() => {
        onCerrarRef.current = onCerrar;
    });

    // Ejecuta un temporizador para cerrar automáticamente el mensaje a los 4s.
    useEffect(() => {
        const temporizador = setTimeout(() => {
            onCerrarRef.current();
        }, duracion);

        // Limpia el temporizador si el componente se desmonta
        // o cambian el mensaje o la duración.
        return () => clearTimeout(temporizador);
    }, [mensaje, duracion]);

    return (
        <div
            className={`toast toast--${tipo}`}
            // Los lectores de pantalla anuncian el mensaje según su tipo.
            role={tipo === "error" ? "alert" : "status"} // role: mejora la accesibilidad para lectores de pantalla.
        >
            <p>{mensaje}</p>

            {/* Permite cerrar el mensaje manualmente. */}
            <button
                type="button"
                className="toast__cerrar"
                onClick={onCerrar}
                aria-label="Cerrar mensaje"
            >
                ×
            </button>
        </div>
    );
}

export default Toast;
