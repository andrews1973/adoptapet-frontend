
import { useEffect, useState } from "react";

// Servicios para consultar las solicitudes y actualizar su estado.
import {
    obtenerSolicitudesAdmin,
    actualizarEstadoSolicitud
} from "../../servicios/solicitudAdopcion.service.js";

// Componentes reutilizables para confirmaciones y notificaciones.
import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";
import GridSolicitudes from "../../components/solicitudes/GridSolicitudes.jsx";

// Funciones auxiliares para mostrar errores.
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";

import "./SolicitudesAdmin.scss";

function SolicitudesAdmin() {

    // Almacena las solicitudes obtenidas del backend.
    const [solicitudes, setSolicitudes] = useState([]);

    // Controla la carga inicial y las recargas del listado.
    const [cargando, setCargando] = useState(true);

    // Guarda el mensaje de error si falla la consulta.
    const [error, setError] = useState("");

    // Cambia su valor para volver a ejecutar el useEffect.
    const [recargar, setRecargar] = useState(0);

    // Guarda la solicitud y el estado que se quieren confirmar.
    const [confirmacion, setConfirmacion] = useState(null);

    // Indica si se está procesando la aceptación o el rechazo.
    const [procesando, setProcesando] = useState(false);

    // Almacena los datos de la notificación que se mostrará.
    const [toast, setToast] = useState(null);

    // Obtener todas las solicitudes de adopción desde el backend.
    useEffect(() => {
        const cargarSolicitudes = async () => {
            try {
                setCargando(true);
                setError("");

                const respuesta = await obtenerSolicitudesAdmin();

                setSolicitudes(respuesta.solicitudes);
            } catch (error) {
                console.error("Error al obtener solicitudes:", error);

                setError(
                    obtenerMensajeError(
                        error,
                        "No se pudieron cargar las solicitudes."
                    )
                );
            } finally {
                // Se ejecuta tanto si la consulta funciona como si falla.
                setCargando(false);
            }
        };

        cargarSolicitudes();

    // La consulta se repite cuando cambia el valor de recargar.
    }, [recargar]);

    // Abrir el modal con la solicitud y el nuevo estado deseado.
    const handleSolicitarCambioEstado = (solicitud, estado) => {
        setConfirmacion({ solicitud, estado });
    };

    // Ejecutar el cambio de estado después de confirmar en el modal.
    const handleConfirmarCambioEstado = async () => {
        if (!confirmacion) return;

        // Recuperamos la solicitud y el estado que queremos establecer.
        const { solicitud, estado } = confirmacion;

        try {
            setProcesando(true);

            // Enviar al backend el nuevo estado de la solicitud.
            await actualizarEstadoSolicitud(solicitud.id, estado);

            // Cerrar el modal después de actualizar correctamente.
            setConfirmacion(null);

            // Mostrar una notificación según el resultado.
            setToast({
                mensaje: estado === "aceptada"
                    ? "La solicitud se ha aceptado correctamente."
                    : "La solicitud se ha rechazado correctamente.",
                tipo: "exito"
            });

            // Incrementar el contador para volver a cargar el listado.
            setRecargar((valor) => valor + 1);

        } catch (error) {
            console.error("Error al actualizar solicitud:", error);

            // Mostrar el error en una notificación.
            setToast({
                mensaje: obtenerMensajeError(
                    error,
                    "No se pudo actualizar la solicitud."
                ),
                tipo: "error"
            });

        } finally {
            // Finalizar el estado de procesamiento.
            setProcesando(false);
        }
    };

    // Crear una copia y colocar primero las solicitudes pendientes.
    // sort() modifica el array original. Al crear una copia con el operador spread (...), ordenamos los datos sin modificar directamente el estado de React
    const solicitudesOrdenadas = [...solicitudes].sort(
        (a, b) =>
            Number(b.estado === "pendiente") -
            Number(a.estado === "pendiente")
    );

    return (
        <section className="solicitudes-admin">
            <h1>Solicitudes de adopción</h1>

            {/* Mostrar el contenido según el estado de la consulta. */}
            {cargando ? (
                <p>Cargando solicitudes...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : solicitudes.length === 0 ? (
                <p>No hay solicitudes de adopción.</p>
            ) : (
                // Recorrer las solicitudes y crear una tarjeta para cada una.
                <GridSolicitudes
                    solicitudes={solicitudesOrdenadas}
                    onSolicitarCambioEstado={handleSolicitarCambioEstado}
                />
            )}

            {/* Modal de confirmación para aceptar o rechazar. */}
            {confirmacion && (
                <Modal
                    titulo={
                        confirmacion.estado === "aceptada"
                            ? "Aceptar solicitud"
                            : "Rechazar solicitud"
                    }
                    mensaje={
                        confirmacion.estado === "aceptada"
                            ? `¿Quieres aceptar la solicitud de ${confirmacion.solicitud.usuario.nombre} ${confirmacion.solicitud.usuario.apellidos} para adoptar a ${confirmacion.solicitud.mascota.nombre}?`
                            : `¿Quieres rechazar la solicitud de ${confirmacion.solicitud.usuario.nombre} ${confirmacion.solicitud.usuario.apellidos} para adoptar a ${confirmacion.solicitud.mascota.nombre}?`
                    }
                    onConfirmar={handleConfirmarCambioEstado}
                    onCancelar={() => setConfirmacion(null)}
                    cargando={procesando}
                />
            )}

            {/* Notificación del cambio de estado. */}
            {toast && (
                <Toast
                    mensaje={toast.mensaje}
                    tipo={toast.tipo}
                    onCerrar={() => setToast(null)}
                />
            )}
        </section>
    );
}

export default SolicitudesAdmin;

