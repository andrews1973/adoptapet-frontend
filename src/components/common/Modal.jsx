import "./Modal.scss";

function Modal({
    titulo,
    mensaje,
    onConfirmar,
    onCancelar,
    cargando = false
}) {
    return (
        <div className="modal__fondo">
            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-titulo"
            >
                <h2 id="modal-titulo">{titulo}</h2>

                <p>{mensaje}</p>

                <div className="modal__botones">
                    <button
                        type="button"
                        className="modal__boton-cancelar"
                        onClick={onCancelar}
                        disabled={cargando}
                    >
                        Volver
                    </button>

                    <button
                        type="button"
                        className="modal__boton-confirmar"
                        onClick={onConfirmar}
                        disabled={cargando}
                    >
                        {cargando ? "Procesando..." : "Confirmar"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Modal;