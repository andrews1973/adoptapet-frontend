
import { useEffect } from "react";
import "./Toast.scss";

function Toast({
    mensaje,
    tipo = "exito",
    onCerrar,
    duracion = 4000
}) {

    // Cerrar automáticamente el mensaje después de unos segundos.
    useEffect(() => {
        const temporizador = setTimeout(() => {
            onCerrar();
        }, duracion);

        return () => clearTimeout(temporizador);
    }, [mensaje, duracion, onCerrar]);

    return (
        <div
            className={`toast toast--${tipo}`}
            role={tipo === "error" ? "alert" : "status"}
        >
            <p>{mensaje}</p>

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
