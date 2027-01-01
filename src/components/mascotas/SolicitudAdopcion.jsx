import { useEffect, useState } from "react";
import { Link } from "react-router";
import useAuth from "../../hooks/useAuth.js";
import {
    crearSolicitud,
    obtenerMisSolicitudes,
    cancelarSolicitud
} from "../../servicios/solicitudAdopcion.service.js";
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";
import Modal from "../common/Modal.jsx";
import Toast from "../common/Toast.jsx";

// Gestiona la solicitud de adopción de una mascota disponible.
//  contiene toda la lógica y el JSX de la solicitud de adopción
function SolicitudAdopcion({ mascota }) {
    // Recuperamos el estado de autenticación.
    const { autenticado } = useAuth();

    const id = mascota.id;

    // Estado del formulario de solicitud.
    const [mensaje, setMensaje] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [errorSolicitud, setErrorSolicitud] = useState("");
    const [solicitudPendiente, setSolicitudPendiente] = useState(null);
    const [comprobandoSolicitud, setComprobandoSolicitud] = useState(true);
    const [cancelando, setCancelando] = useState(false);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [toast, setToast] = useState(null);

    // Comprobar si el usuario ya tiene una solicitud pendiente.
    useEffect(() => {
        const comprobarSolicitud = async () => {
            if (!autenticado) {
                setComprobandoSolicitud(false);
                return;
            }

            try {
                setComprobandoSolicitud(true);

                const respuesta = await obtenerMisSolicitudes();

                const solicitud = respuesta.solicitudes.find(
                    (solicitud) =>
                        solicitud.mascota.id === id &&
                        solicitud.estado === "pendiente"
                );

                setSolicitudPendiente(solicitud || null);

            } catch (error) {
                console.error("Error al comprobar solicitud:", error);
                setErrorSolicitud(
                    obtenerMensajeError(
                        error,
                        "No se pudo comprobar si ya tienes una solicitud pendiente."
                    )
                );
            } finally {
                setComprobandoSolicitud(false);
            }
        };

        comprobarSolicitud();
    }, [autenticado, id]);

    // Enviar una solicitud de adopción.
    const handleEnviarSolicitud = async (e) => {
        e.preventDefault();

        setEnviando(true);
        setErrorSolicitud("");

        try {
            const respuesta = await crearSolicitud(id, mensaje);

            setSolicitudPendiente(respuesta.solicitud);
            setMensaje("");

        } catch (error) {
            console.error("Error al enviar la solicitud:", error);
            setErrorSolicitud(
                obtenerMensajeError(error, "Error al enviar la solicitud")
            );
        } finally {
            setEnviando(false);
        }
    };

    // Cancelar una solicitud de adopción.
    const handleCancelarSolicitud = async () => {
        try {
            setCancelando(true);
            setErrorSolicitud("");

            await cancelarSolicitud(solicitudPendiente.id);

            setSolicitudPendiente(null);
            setMensaje("");
            setMostrarModal(false);

            setToast({
                tipo: "exito",
                mensaje: "Solicitud cancelada correctamente."
            });

        } catch (error) {
            console.error("Error al cancelar la solicitud:", error);
            setErrorSolicitud(
                obtenerMensajeError(error, "No se pudo cancelar la solicitud.")
            );
        } finally {
            setCancelando(false);
        }
    };

    return (
        <>
            {/* Formulario de solicitud de adopción. */}
            <div className="detalle-mascota__solicitud">
                <h2>¿Quieres adoptar a {mascota.nombre.toUpperCase()}?</h2>

                {!autenticado ? (
                    <p>
                        <Link to="/login">Inicia sesión</Link>{" "}
                        para solicitar su adopción.
                    </p>
                ) : comprobandoSolicitud ? (
                    <p>Comprobando solicitud...</p>
                ) : solicitudPendiente ? (
                    <>
                        <p className="detalle-mascota__exito">
                            Tu solicitud de adopción de <strong>{mascota.nombre.toUpperCase()}</strong> se ha enviado correctamente. ¡Gracias por tu interés en adoptar a esta mascota! 🐾
                        </p>

                        <p className="detalle-mascota__exito">
                            Nos pondremos en contacto contigo por 📩 correo electrónico o 📞 teléfono
                            para continuar con el <strong>proceso de adopción.</strong>
                        </p>

                        <p className="detalle-mascota__exito">
                            Durante este proceso tendremos una entrevista contigo para conocerte mejor,
                            resolver tus dudas y valorar si puedes ofrecerle el hogar que necesita. 🏠
                        </p>

                        <p className="detalle-mascota__exito">
                            ¡Gracias por darle una oportunidad de una nueva vida! ❤️
                        </p>

                        <button
                            type="button"
                            onClick={() => setMostrarModal(true)}
                            disabled={cancelando}
                        >
                            Cancelar solicitud
                        </button>
                    </>
                ) : (
                    <form onSubmit={handleEnviarSolicitud}>
                        <label htmlFor="mensaje">
                            Cuéntanos por qué quieres adoptar a {mascota.nombre}
                        </label>

                        <textarea
                            id="mensaje"
                            value={mensaje}
                            onChange={(e) => setMensaje(e.target.value)}
                            maxLength={1000}
                            placeholder="Escribe un mensaje..."
                        />

                        <button type="submit" disabled={enviando}>
                            {enviando ? "Enviando..." : "Solicitar adopción"}
                        </button>
                    </form>
                )}

                {errorSolicitud && (
                    <p className="detalle-mascota__error" role="alert">
                        {errorSolicitud}
                    </p>
                )}
            </div>

            {/* Modal de confirmación para cancelar la solicitud. */}
            {mostrarModal && (
                <Modal
                    titulo="¿Cancelar solicitud?"
                    mensaje="¿Estás seguro de que quieres cancelar esta solicitud de adopción?"
                    onConfirmar={handleCancelarSolicitud}
                    onCancelar={() => setMostrarModal(false)}
                    cargando={cancelando}
                />
            )}

            {/* Notificación de cancelación. */}
            {toast && (
                <Toast
                    tipo={toast.tipo}
                    mensaje={toast.mensaje}
                    onCerrar={() => setToast(null)}
                />
            )}
        </>
    );
}

export default SolicitudAdopcion;
