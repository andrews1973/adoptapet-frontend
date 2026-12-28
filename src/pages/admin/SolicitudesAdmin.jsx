
import { useEffect, useState } from "react";
import { Link } from "react-router";

import {
    obtenerSolicitudesAdmin,
    actualizarEstadoSolicitud
} from "../../servicios/solicitudAdopcion.service.js";

import "./SolicitudesAdmin.scss";

function SolicitudesAdmin() {

    const [solicitudes, setSolicitudes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [actualizando, setActualizando] = useState(null);

    // Obtener todas las solicitudes.
    const cargarSolicitudes = async () => {
        try {
            setCargando(true);
            setError("");

            const respuesta = await obtenerSolicitudesAdmin();

            setSolicitudes(respuesta.solicitudes);
        } catch (error) {
            console.error("Error al obtener solicitudes:", error);
            setError("No se pudieron cargar las solicitudes.");
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarSolicitudes();
    }, []);

    // Aceptar o rechazar una solicitud.
    const handleActualizarEstado = async (id, estado) => {
        try {
            setActualizando(id);
            setError("");

            await actualizarEstadoSolicitud(id, estado);

            // Actualizamos la lista después de cambiar el estado.
            await cargarSolicitudes();

        } catch (error) {
            console.error("Error al actualizar solicitud:", error);
            setError(
                error.response?.data?.msg ||
                "No se pudo actualizar la solicitud."
            );
        } finally {
            setActualizando(null);
        }
    };

    // Formatear la fecha de solicitud.
    const formatearFecha = (fecha) => {
        return new Date(fecha).toLocaleDateString("es-ES");
    };

    return (
        <section className="solicitudes-admin">
            <h2>Solicitudes de adopción</h2>

            {cargando ? (
                <p>Cargando solicitudes...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : solicitudes.length === 0 ? (
                <p>No hay solicitudes de adopción.</p>
            ) : (
                <div className="solicitudes-admin__lista">
                    {solicitudes.map((solicitud) => (
                        <article
                            key={solicitud.id}
                            className="solicitudes-admin__tarjeta"
                        >
                            <div>
                                <div>
                                   <h3>{solicitud.mascota.nombre}</h3>

                                
                                    <strong>Código:</strong>{" "}
                                    <Link
                                        to={`/mascotas/${solicitud.mascota.id}`}
                                    >
                                        {solicitud.mascota.codigoIdentificacion}
                                    </Link>
                                
                                </div>

                                <p>
                                    <strong>Solicitante:</strong>{" "}
                                    {solicitud.usuario.nombre}{" "}
                                    {solicitud.usuario.apellidos}
                                </p>

                                <p>
                                    <strong>Correo:</strong>{" "}
                                    {solicitud.usuario.email}
                                </p>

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
                                    {solicitud.estado}
                                </p>
                            </div>

                            {solicitud.estado === "pendiente" && (
                                <div className="solicitudes-admin__acciones">
                                    <button
                                        type="button"
                                        disabled={actualizando !== null}
                                        onClick={() =>
                                            handleActualizarEstado(
                                                solicitud.id,
                                                "aceptada"
                                            )
                                        }
                                    >
                                        {actualizando === solicitud.id
                                            ? "Actualizando..."
                                            : "Aceptar"}
                                    </button>

                                    <button
                                        type="button"
                                        disabled={actualizando !== null}
                                        onClick={() =>
                                            handleActualizarEstado(
                                                solicitud.id,
                                                "rechazada"
                                            )
                                        }
                                    >
                                        {actualizando === solicitud.id
                                            ? "Actualizando..."
                                            : "Rechazar"}
                                    </button>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default SolicitudesAdmin;
