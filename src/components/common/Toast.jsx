import { useEffect } from "react";
import "./Toast.scss";

// Componente reutilizable para mostrar mensajes temporales.
// 
function Toast({
    mensaje,
    tipo = "exito", // Tipo de mensaje por defecto para el css principalmente y accesibilidad.
    onCerrar, // Función que se ejecuta al cerrar el Toast
    duracion = 5000 // Tiempo visible en milisegundos (4 segundos).
}) {

    // Ejecuta un temporizador para cerrar automáticamente el mensaje a los 5s.
    useEffect(() => {
        const temporizador = setTimeout(() => {
            onCerrar();
        }, duracion);

        // Limpia el temporizador si el componente se desmonta
        // o cambian las dependencias del efecto.
        return () => clearTimeout(temporizador);
    }, [mensaje, duracion, onCerrar]); // ejecuta el temporizador cuando aparece el componente o cambian sus dependencias.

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
