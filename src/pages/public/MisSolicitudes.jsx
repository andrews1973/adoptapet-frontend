
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { obtenerMisSolicitudes } from "../../servicios/solicitudAdopcion.service.js";

import "./MisSolicitudes.scss";

function MisSolicitudes() {
    const [solicitudes, setSolicitudes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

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
                    error.response?.data?.msg ||
                    "No se pudieron cargar tus solicitudes."
                );
            } finally {
                setCargando(false);
            }
        };

        cargarSolicitudes();
    }, []);

    // Formatear la fecha de solicitud.
    const formatearFecha = (fecha) => {
        return new Date(fecha).toLocaleDateString("es-ES");
    };

    // Formatear el estado de la solicitud.
    const formatearEstado = (estado) => {
        const estados = {
            pendiente: "Pendiente",
            aceptada: "Aceptada",
            rechazada: "Rechazada",
        };

        return estados[estado] || estado;
    };

    return (
        <main className="mis-solicitudes">
            <h1>Mis solicitudes de adopción</h1>

            {cargando ? (
                <p>Cargando solicitudes...</p>
            ) : error ? (
                <p className="mis-solicitudes__error" role="alert">
                    {error}
                </p>
            ) : solicitudes.length === 0 ? (
                <div className="mis-solicitudes__vacio">
                    <p>Todavía no has enviado ninguna solicitud.</p>
                    <Link to="/">Ver mascotas disponibles</Link>
                </div>
            ) : (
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
                                        {formatearEstado(solicitud.estado)}
                                    </span>
                                </p>

                                <div className="mis-solicitudes__mensaje">
                                    <strong>Mi mensaje:</strong>
                                    <p>
                                        {solicitud.mensaje || "Sin mensaje"}
                                    </p>
                                </div>

                                <Link to={`/mascotas/${solicitud.mascota.id}`}>
                                    Ver mascota
                                </Link>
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
            )}
        </main>
    );
}

export default MisSolicitudes;
