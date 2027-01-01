

import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
    obtenerMisSolicitudes,
    cancelarSolicitud
} from "../../servicios/solicitudAdopcion.service.js";
import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";
import formatearEstadoSolicitud from "../../helpers/formatearEstadoSolicitud.js";
import formatearFecha from "../../helpers/formatearFecha.js";
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";

import "./MisSolicitudes.scss";

function MisSolicitudes() {
    const [solicitudes, setSolicitudes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // Solicitud seleccionada para cancelar y estado de la confirmación.
    const [solicitudACancelar, setSolicitudACancelar] = useState(null);
    const [cancelando, setCancelando] = useState(false);

    // Estado de las notificaciones.
    const [toast, setToast] = useState(null);

    // Obtener las solicitudes del usuario autenticado.
    useEffect(() => {
        const cargarSolicitudes = async () => {
            try {
                setCargando(true);
                setError("");

                const respuesta = await obtenerMisSolicitudes();

                setSolicitudes(respuesta.solicitudes);
            } catch (error) {
                console.error("Error al obtener solicitudes:", error);
                setError(
                    obtenerMensajeError(
                        error,
                        "No se pudieron cargar tus solicitudes."
                    )
                );
            } finally {
                setCargando(false);
            }
        };

        cargarSolicitudes();
    }, []);

    // Abrir el modal para confirmar la cancelación de una solicitud.
    const handleSolicitarCancelacion = (solicitud) => {
        setSolicitudACancelar(solicitud);
    };

    // Cancelar la solicitud confirmada en el modal.
    const handleConfirmarCancelacion = async () => {
        if (!solicitudACancelar) return;

        try {
            setCancelando(true);
            setError("");

            await cancelarSolicitud(solicitudACancelar.id);

            setSolicitudes((solicitudesActuales) =>
                solicitudesActuales.map((item) =>
                    item.id === solicitudACancelar.id
                        ? { ...item, estado: "cancelada" }
                        : item
                )
            );

            setToast({
                mensaje: "Solicitud cancelada correctamente.",
                tipo: "exito"
            });

        } catch (error) {
            console.error("Error cancelando la solicitud:", error);
            setError(
                obtenerMensajeError(
                    error,
                    "No se ha podido cancelar la solicitud."
                )
            );
        } finally {
            setCancelando(false);
            setSolicitudACancelar(null);
        }
    };

    return (
        <div className="mis-solicitudes">
            <h1>Mis solicitudes de adopción</h1>

            {cargando ? (
                <p>Cargando solicitudes...</p>
            ) : error && solicitudes.length === 0 ? (
                <p className="mis-solicitudes__error" role="alert">
                    {error}
                </p>
            ) : solicitudes.length === 0 ? (
                <div className="mis-solicitudes__vacio">
                    <p>Todavía no has enviado ninguna solicitud.</p>
                    <Link to="/">Ver mascotas disponibles</Link>
                </div>
            ) : (
                <>
                    {error && (
                        <p className="mis-solicitudes__error" role="alert">
                            {error}
                        </p>
                    )}

                    <section className="mis-solicitudes__lista">
                        {solicitudes.map((solicitud) => (
                            <article
                                className="mis-solicitudes__tarjeta"
                                key={solicitud.id}
                            >
                                <div className="mis-solicitudes__informacion">
                                    <h2>{solicitud.mascota.nombre}</h2>

                                    <p>
                                        {solicitud.mascota.especie?.nombre}
                                        {" · "}
                                        {solicitud.mascota.raza || "Sin raza"}
                                    </p>

                                    <p>
                                        <strong>Fecha:</strong>{" "}
                                        {formatearFecha(solicitud.fechaSolicitud)}
                                    </p>

                                    <p>
                                        <strong>Estado:</strong>{" "}
                                        <span className={`mis-solicitudes__estado mis-solicitudes__estado--${solicitud.estado}`}>
                                            {formatearEstadoSolicitud(solicitud.estado)}
                                        </span>
                                    </p>

                                    <div className="mis-solicitudes__mensaje">
                                        <strong>Mi mensaje:</strong>
                                        <p>
                                            {solicitud.mensaje || "Sin mensaje"}
                                        </p>
                                    </div>
                                    <p>
                                        <Link to={`/mascotas/${solicitud.mascota.id}`}>
                                            Ver mascota
                                        </Link>
                                    </p>

                                    {solicitud.estado === "pendiente" && (
                                        <button
                                            type="button"
                                            className="mis-solicitudes__boton-cancelar"
                                            onClick={() =>
                                                handleSolicitarCancelacion(solicitud)
                                            }
                                        >
                                            Cancelar solicitud
                                        </button>
                                    )}
                                </div>

                                {solicitud.mascota.imagenUrl && (
                                    <div className="mis-solicitudes__imagen">
                                        <img
                                            src={solicitud.mascota.imagenUrl}
                                            alt={solicitud.mascota.nombre}
                                        />
                                    </div>
                                )}
                            </article>
                        ))}
                    </section>
                </>
            )}

            {/* Modal de confirmación para cancelar la solicitud. */}
            {solicitudACancelar && (
                <Modal
                    titulo="Cancelar solicitud"
                    mensaje={`¿Quieres cancelar tu solicitud para ${solicitudACancelar.mascota.nombre}?`}
                    onConfirmar={handleConfirmarCancelacion}
                    onCancelar={() => setSolicitudACancelar(null)}
                    cargando={cancelando}
                />
            )}

            {/* Notificación de cancelación. */}
            {toast && (
                <Toast
                    mensaje={toast.mensaje}
                    tipo={toast.tipo}
                    onCerrar={() => setToast(null)}
                />
            )}
        </div>
    );
}

export default MisSolicitudes;
