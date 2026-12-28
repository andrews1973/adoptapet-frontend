
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import useMascota from "../../hooks/useMascota.js";
import useAuth from "../../hooks/useAuth.js";
import calcularEdad from "../../helpers/calcularEdad.js";
import { crearSolicitud } from "../../servicios/solicitudAdopcion.service.js";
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

function DetalleMascota() {
    // Recuperamos el ID de la mascota desde la URL.
    const { id } = useParams();

    // Obtenemos los datos y estados mediante nuestro hook.
    const { mascota, cargando, error } = useMascota(id);

    // Recuperamos el estado de autenticación.
    const { autenticado } = useAuth();

    // Estado del formulario de solicitud.
    const [mensaje, setMensaje] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [errorSolicitud, setErrorSolicitud] = useState("");
    const [solicitudEnviada, setSolicitudEnviada] = useState(false);

    const navigate = useNavigate();

    // Volver a la página anterior.
    const handleVolver = () => {
        navigate(-1);
    };

    // Enviar una solicitud de adopción.
    const handleEnviarSolicitud = async (e) => {
        e.preventDefault();

        setEnviando(true);
        setErrorSolicitud("");

        try {
            const respuesta = await crearSolicitud(id, mensaje);

            setSolicitudEnviada(true);
            setMensaje("");
        } catch (error) {
            setErrorSolicitud(
                error.response?.data?.msg || "Error al enviar la solicitud"
            );
        } finally {
            setEnviando(false);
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
                    </div>

                    <div className="detalle-mascota__descripcion">
                        <h2>Sobre {mascota.nombre}</h2>
                        <p>{mascota.descripcion}</p>
                    </div>

                    <p className="detalle-mascota__estado">
                        Estado: {mascota.estado}
                    </p>

                    {/* Formulario de solicitud de adopción. */}
                    {mascota.estado === "disponible" && (
                        <div className="detalle-mascota__solicitud">
                            <h2>¿Quieres adoptar a {mascota.nombre}?</h2>

                            {!autenticado ? (
                                <p>
                                    <Link to="/login">
                                        Inicia sesión
                                    </Link>{" "}
                                    para solicitar su adopción.
                                </p>
                            ) : solicitudEnviada ? (
                                <p className="detalle-mascota__exito">
                                    Tu solicitud se ha enviado correctamente.
                                </p>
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
                                        placeholder="Escribe un mensaje (opcional)..."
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
                            <button type="button" onClick={handleVolver}>
                                Cancelar
                            </button>
                        </div>
                    )}

                </div>

            </section>

        </main>
    );
}

export default DetalleMascota;


