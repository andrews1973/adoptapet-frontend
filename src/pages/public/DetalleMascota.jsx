
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import useMascota from "../../hooks/useMascota.js";
import useAuth from "../../hooks/useAuth.js";
import calcularEdad from "../../helpers/calcularEdad.js";
import {
    crearSolicitud,
    obtenerMisSolicitudes,
    cancelarSolicitud
} from "../../servicios/solicitudAdopcion.service.js";
import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";
import "./DetalleMascota.scss";

// Formatea el tamaño para mostrarlo correctamente.
const formatearTamano = (tamano) => {
    const tamanos = {
        pequeno: "Pequeño",
        mediano: "Mediano",
        grande: "Grande",
    };

    return tamanos[tamano] || tamano;
};

function DetalleMascota({ modo = "publico" }) {
    // Recuperamos el ID de la mascota desde la URL.
    const { id } = useParams();

    // Determina si la ficha se muestra en modo administración.
    const esAdmin = modo === "admin";

    // Obtenemos los datos y estados mediante nuestro hook.
    const { mascota, cargando, error } = useMascota(id);

    // Recuperamos el estado de autenticación.
    const { autenticado } = useAuth();

    // Estado del formulario de solicitud.
    const [mensaje, setMensaje] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [errorSolicitud, setErrorSolicitud] = useState("");
    const [solicitudPendiente, setSolicitudPendiente] = useState(null);
    const [comprobandoSolicitud, setComprobandoSolicitud] = useState(true);
    const [cancelando, setCancelando] = useState(false);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [toast, setToast] = useState(null);

    const navigate = useNavigate();

    // Comprobar si el usuario ya tiene una solicitud pendiente.
    useEffect(() => {
        const comprobarSolicitud = async () => {
            // En administración no se gestionan solicitudes desde la ficha.
            if (esAdmin || !autenticado) {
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
                    "No se pudo comprobar si ya tienes una solicitud pendiente."
                );
            } finally {
                setComprobandoSolicitud(false);
            }
        };

        comprobarSolicitud();
    }, [autenticado, id, esAdmin]);

    // Volver a la página anterior o al listado de mascotas en administración.
    const handleVolver = () => {
        if (esAdmin) {
            navigate("/admin/mascotas");
            return;
        }

        navigate(-1);
    };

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
            setErrorSolicitud(
                error.response?.data?.msg || "Error al enviar la solicitud"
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
            setErrorSolicitud(
                error.response?.data?.msg || "No se pudo cancelar la solicitud."
            );
        } finally {
            setCancelando(false);
        }
    };

    if (cargando) {
        return <p>Cargando información de la mascota...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!mascota) {
        return <p>Mascota no encontrada.</p>;
    }

    return (
        <main className="detalle-mascota">
            <button type="button" onClick={handleVolver}>
                Volver
            </button>

            <section className="detalle-mascota__contenido">

                {/* Imagen principal. */}
                <div className="detalle-mascota__imagen">
                    {mascota.imagenUrl ? (
                        <img
                            src={mascota.imagenUrl}
                            alt={mascota.nombre}
                        />
                    ) : (
                        <span>Sin fotografía</span>
                    )}
                </div>

                {/* Información principal. */}
                <div className="detalle-mascota__informacion">
                    <h1>{mascota.nombre}</h1>

                    <p className="detalle-mascota__especie">
                        {mascota.especie?.nombre}
                        {" · "}
                        {mascota.raza || "Sin raza"}
                    </p>

                    <div className="detalle-mascota__caracteristicas">
                        <div>
                            <span>Sexo</span>
                            <strong>{mascota.sexo}</strong>
                        </div>

                        <div>
                            <span>Tamaño</span>
                            <strong>{formatearTamano(mascota.tamano)}</strong>
                        </div>

                        <div>
                            <span>Edad</span>
                            <strong>{calcularEdad(mascota.fechaNacimiento)}</strong>
                        </div>

                        {/* Datos adicionales visibles únicamente en administración. */}
                        {esAdmin && (
                            <>
                                <div>
                                    <span>Código de identificación</span>
                                    <strong>
                                        {mascota.codigoIdentificacion}
                                    </strong>
                                </div>

                                <div>
                                    <span>Microchip</span>
                                    <strong>
                                        {mascota.microchip || "Sin microchip"}
                                    </strong>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="detalle-mascota__descripcion">
                        <h2>Sobre {mascota.nombre}</h2>
                        <p>{mascota.descripcion}</p>
                    </div>

                    <p className="detalle-mascota__estado">
                        Estado: {mascota.estado}
                    </p>
                </div>

                {/* Enlace a contacto antes de la solicitud de adopción (solo modo público). */}
                {!esAdmin && (
                    <p className="detalle-mascota__contacto">
                        ¿Tienes alguna duda o quieres saber más sobre{" "}
                        {mascota.nombre}?{" "}
                        <Link to="/contacto">Contacta con nosotros</Link>
                    </p>
                )}

                {/* Formulario de solicitud de adopción (solo modo público). */}
                {!esAdmin && mascota.estado === "disponible" && (
                    <div className="detalle-mascota__solicitud">
                        <h2>¿Quieres adoptar a {mascota.nombre.toUpperCase()}?</h2>

                        {!autenticado ? (
                            <p>
                                <Link to="/login">
                                    Inicia sesión
                                </Link>{" "}
                                para solicitar su adopción.
                            </p>
                        ) : comprobandoSolicitud ? (
                            <p>Comprobando solicitud...</p>
                        ) : solicitudPendiente ? (
                            <>
                                <p className="detalle-mascota__exito">
                                    Tu solicitud de adopcion de <strong>{mascota.nombre.toUpperCase()}</strong> se ha enviado correctamente. ¡Gracias por tu interés en adoptar a esta mascota! 🐾 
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

                                {errorSolicitud && (
                                    <p className="detalle-mascota__error">
                                        {errorSolicitud}
                                    </p>
                                )}

                                <button type="submit" disabled={enviando}>
                                    {enviando ? "Enviando..." : "Solicitar adopción"}
                                </button>
                            </form>
                        )}

                        {errorSolicitud && !comprobandoSolicitud && (
                            <p className="detalle-mascota__error" role="alert">
                                {errorSolicitud}
                            </p>
                        )}
                    </div>
                )}

            </section>

            {/* Modal de confirmación para cancelar la solicitud. */}
            {!esAdmin && mostrarModal && (
                <Modal
                    titulo="¿Cancelar solicitud?"
                    mensaje="¿Estás seguro de que quieres cancelar esta solicitud de adopción?"
                    onConfirmar={handleCancelarSolicitud}
                    onCancelar={() => setMostrarModal(false)}
                    cargando={cancelando}
                />
            )}

            {/* Notificación de cancelación. */}
            {!esAdmin && toast && (
                <Toast
                    tipo={toast.tipo}
                    mensaje={toast.mensaje}
                    onCerrar={() => setToast(null)}
                />
            )}

        </main>
    );
}

export default DetalleMascota;
