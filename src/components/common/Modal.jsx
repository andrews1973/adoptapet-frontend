import "./Modal.scss";

// Componente modal reutilizable para confirmar acciones.
function Modal({
    titulo,
    mensaje,
    onConfirmar,
    onCancelar,
    cargando = false // Valor por defecto: no está procesando.
}) {
    return (
        // Fondo que cubre la pantalla.
        <div className="modal__fondo">
            <div
                className="modal"
                role="dialog" // Indica que es una ventana de diálogo.
                aria-modal="true" // Indica que es un modal.
                aria-labelledby="modal-titulo" // Asocia el título con el diálogo.
            >
                <h2 id="modal-titulo">{titulo}</h2>

                <p>{mensaje}</p>

                <div className="modal__botones">
                    {/* Botón para cancelar y cerrar el modal. */}
                    <button
                        type="button"
                        className="modal__boton-cancelar"
                        onClick={onCancelar}
                        disabled={cargando}
                    >
                        Volver
                    </button>

                    {/* Botón para confirmar la acción. */}
                    <button
                        type="button"
                        className="modal__boton-confirmar"
                        onClick={onConfirmar}
                        disabled={cargando}
                    >
                        {/* Cambia el texto mientras se procesa la acción. */}
                        {cargando ? "Procesando..." : "Confirmar"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Modal;