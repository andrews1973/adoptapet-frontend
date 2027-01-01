import { Link } from "react-router";
import formatearEstadoSolicitud from "../../helpers/formatearEstadoSolicitud.js";
import formatearFecha from "../../helpers/formatearFecha.js";
import "./SolicitudCard.scss";

// Componente que muestra la información de una solicitud y sus acciones.
function SolicitudCard({
    solicitud, // Datos de la solicitud.
    onSolicitarCambioEstado, // Notifica al padre el estado que se quiere confirmar.
}) {
    return (
        <article className="solicitud-card">
            <div>
                {/* Información de la mascota solicitada. */}
                <div>
                    <h3>{solicitud.mascota.nombre}</h3>

                    <strong>Código:</strong>{" "}
                    <Link
                        to={`/admin/mascotas/${solicitud.mascota.id}`}
                    >
                        {solicitud.mascota.codigoIdentificacion}
                    </Link>
                </div>

                {/* Datos de contacto del solicitante. */}
                <p>
                    <strong>Solicitante:</strong>{" "}
                    {solicitud.usuario.nombre}{" "}
                    {solicitud.usuario.apellidos}
                </p>

                <p>
                    <strong>Correo:</strong>{" "}
                    <a href={`mailto:${solicitud.usuario.email}`}>
                        {solicitud.usuario.email}
                    </a>
                </p>

                <p>
                    <strong>Teléfono:</strong>{" "}
                    {solicitud.usuario.telefono ? (
                        <a href={`tel:${solicitud.usuario.telefono}`}>
                            {solicitud.usuario.telefono}
                        </a>
                    ) : (
                        "No facilitado"
                    )}
                </p>

                {/* Información de la solicitud. */}
                <p>
                    <strong>Fecha:</strong>{" "}
                    {formatearFecha(solicitud.fechaSolicitud)}
                </p>

                <p>
                    <strong>Mensaje:</strong>{" "}
                    {solicitud.mensaje || "Sin mensaje"}
                </p>

                <p>
                    <strong>Estado:</strong>{" "}
                    {formatearEstadoSolicitud(solicitud.estado)}
                </p>
            </div>

            {/* Solo se puede aceptar o rechazar una solicitud pendiente. */}
            {solicitud.estado === "pendiente" && (
                <div className="solicitud-card__acciones">
                    <button
                        type="button"
                        onClick={() =>
                            onSolicitarCambioEstado(
                                solicitud,
                                "aceptada"
                            )
                        }
                    >
                        Aceptar
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            onSolicitarCambioEstado(
                                solicitud,
                                "rechazada"
                            )
                        }
                    >
                        Rechazar
                    </button>
                </div>
            )}
        </article>
    );
}

export default SolicitudCard;
