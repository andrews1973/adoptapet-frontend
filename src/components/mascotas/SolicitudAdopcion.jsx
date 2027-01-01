// Hooks de React para gestionar efectos y estados.
import { useEffect, useState } from "react";

// Componente Link para navegar entre páginas.
import { Link } from "react-router";

// Hook para acceder al contexto de autenticación.
import useAuth from "../../hooks/useAuth.js";

// Servicios para gestionar las solicitudes en el backend.
import {
    crearSolicitud,
    obtenerMisSolicitudes,
    cancelarSolicitud
} from "../../servicios/solicitudAdopcion.service.js";

// Helper para obtener mensajes de error comprensibles.
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";

// Componentes reutilizables para ventanas y notificaciones.
import Modal from "../common/Modal.jsx";
import Toast from "../common/Toast.jsx";

// Gestiona la solicitud de adopción de una mascota disponible.
function SolicitudAdopcion({ mascota }) {

    // Recuperamos si el usuario ha iniciado sesión.
    const { autenticado } = useAuth();

    // Guardamos el ID de la mascota para utilizarlo en las peticiones.
    const id = mascota.id;

    // Estado del formulario de solicitud.
    const [mensaje, setMensaje] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [errorSolicitud, setErrorSolicitud] = useState("");

    // Guarda la solicitud pendiente del usuario, si existe.
    const [solicitudPendiente, setSolicitudPendiente] = useState(null);

    // Controla la comprobación inicial de solicitudes.
    const [comprobandoSolicitud, setComprobandoSolicitud] = useState(true);

    // Controla el proceso de cancelación.
    const [cancelando, setCancelando] = useState(false);

    // Controla la visibilidad del modal de confirmación.
    const [mostrarModal, setMostrarModal] = useState(false);

    // Guarda los datos de la notificación Toast.
    const [toast, setToast] = useState(null);

    // Comprobar si el usuario ya tiene una solicitud pendiente.
    useEffect(() => {
        const comprobarSolicitud = async () => {

            // Si no está autenticado, no necesita consultar sus solicitudes.
            if (!autenticado) {
                setComprobandoSolicitud(false);
                return;
            }

            try {
                setComprobandoSolicitud(true);

                // Recuperamos las solicitudes del usuario desde el backend.
                const respuesta = await obtenerMisSolicitudes();

                // Buscamos una solicitud pendiente para esta mascota.
                const solicitud = respuesta.solicitudes.find(
                    (solicitud) =>
                        solicitud.mascota.id === id &&
                        solicitud.estado === "pendiente"
                );

                // Guardamos la solicitud encontrada o null si no existe.
                setSolicitudPendiente(solicitud || null);

            } catch (error) {
                console.error("Error al comprobar solicitud:", error);

                // Mostramos un mensaje de error comprensible.
                setErrorSolicitud(
                    obtenerMensajeError(
                        error,
                        "No se pudo comprobar si ya tienes una solicitud pendiente."
                    )
                );
            } finally {
                // Finalizamos la comprobación tanto si funciona como si falla.
                setComprobandoSolicitud(false);
            }
        };

        // Ejecutamos la comprobación.
        comprobarSolicitud();

    // Se repite si cambia la autenticación o el ID de la mascota.
    }, [autenticado, id]);

    // Enviar una solicitud de adopción.
    const handleEnviarSolicitud = async (e) => {

        // Evitamos que el formulario recargue la página.
        e.preventDefault();

        setEnviando(true);
        setErrorSolicitud("");

        try {
            // Enviamos al backend el ID de la mascota y el mensaje.
            const respuesta = await crearSolicitud(id, mensaje);

            // Guardamos la solicitud creada.
            setSolicitudPendiente(respuesta.solicitud);

            // Limpiamos el campo del mensaje.
            setMensaje("");

        } catch (error) {
            console.error("Error al enviar la solicitud:", error);

            // Mostramos el error recibido.
            setErrorSolicitud(
                obtenerMensajeError(error, "Error al enviar la solicitud")
            );
        } finally {
            // Finalizamos el estado de envío.
            setEnviando(false);
        }
    };

    // Cancelar una solicitud de adopción.
    const handleCancelarSolicitud = async () => {
        try {
            setCancelando(true);
            setErrorSolicitud("");

            // Enviamos al backend el ID de la solicitud que queremos cancelar.
            await cancelarSolicitud(solicitudPendiente.id);

            // Actualizamos la interfaz después de cancelar.
            setSolicitudPendiente(null);
            setMensaje("");
            setMostrarModal(false);

            // Mostramos una notificación de éxito.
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
            // Finalizamos el proceso de cancelación.
            setCancelando(false);
        }
    };

    return (
        <>
            {/* Formulario y contenido de la solicitud de adopción. */}
            <div className="detalle-mascota__solicitud">
                <h2>¿Quieres adoptar a {mascota.nombre.toUpperCase()}?</h2>

                {/* Si no está autenticado, mostramos el enlace al Login. */}
                {!autenticado ? (
                    <p>
                        <Link to="/login">Inicia sesión</Link>{" "}
                        para solicitar su adopción.
                    </p>

                // Mientras consultamos las solicitudes, mostramos un mensaje.
                ) : comprobandoSolicitud ? (
                    <p>Comprobando solicitud...</p>

                // Si ya tiene una solicitud pendiente, mostramos su información.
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

                        {/* Abrimos el modal para confirmar la cancelación. */}
                        <button
                            type="button"
                            onClick={() => setMostrarModal(true)}
                            disabled={cancelando}
                        >
                            Cancelar solicitud
                        </button>
                    </>

                // Si no tiene solicitud pendiente, mostramos el formulario.
                ) : (
                    <form onSubmit={handleEnviarSolicitud}>
                        <label htmlFor="mensaje">
                            Cuéntanos por qué quieres adoptar a {mascota.nombre}
                        </label>

                        {/* Campo controlado por el estado mensaje. */}
                        <textarea
                            id="mensaje"
                            value={mensaje}
                            onChange={(e) => setMensaje(e.target.value)}
                            maxLength={1000}
                            placeholder="Escribe un mensaje..."
                        />

                        {/* Desactivamos el botón mientras se envía la solicitud. */}
                        <button type="submit" disabled={enviando}>
                            {enviando ? "Enviando..." : "Solicitar adopción"}
                        </button>
                    </form>
                )}

                {/* Mostramos los errores cuando existen. */}
                {errorSolicitud && (
                    <p className="detalle-mascota__error" role="alert">
                        {errorSolicitud}
                    </p>
                )}
            </div>

            {/* Modal para confirmar la cancelación de la solicitud. */}
            {mostrarModal && (
                <Modal
                    titulo="¿Cancelar solicitud?"
                    mensaje="¿Estás seguro de que quieres cancelar esta solicitud de adopción?"
                    onConfirmar={handleCancelarSolicitud}
                    onCancelar={() => setMostrarModal(false)}
                    cargando={cancelando}
                />
            )}

            {/* Notificación que aparece después de cancelar correctamente. */}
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
