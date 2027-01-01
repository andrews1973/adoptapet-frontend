import { Link, useNavigate, useParams } from "react-router";
import useMascota from "../../hooks/useMascota.js";
import calcularEdad from "../../helpers/calcularEdad.js";
import formatearEstadoMascota from "../../helpers/formatearEstadoMascota.js";
import formatearSexo from "../../helpers/formatearSexo.js";
import formatearTamano from "../../helpers/formatearTamano.js";
import SolicitudAdopcion from "../../components/mascotas/SolicitudAdopcion.jsx";
import "./DetalleMascota.scss";

function DetalleMascota({ modo = "publico" }) {
    // Recuperamos el ID de la mascota desde la URL.
    const { id } = useParams();

    // Obtenemos los datos y estados mediante nuestro hook.
    const { mascota, cargando, error } = useMascota(id);

    const navigate = useNavigate();

    // Determina si la ficha se muestra en modo administración.
    const esAdmin = modo === "admin";

    // Volver a la página anterior o al listado de mascotas en administración.
    const handleVolver = () => {
        if (esAdmin) {
            navigate("/admin/mascotas");
            return;
        }

        navigate(-1);
    };

    if (cargando) {
        return <p>Cargando información de la mascota...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (!mascota) {
        return <p>Mascota no encontrada.</p>;
    }

    return (
        <div className="detalle-mascota">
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
                            <strong>{formatearSexo(mascota.sexo)}</strong>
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
                        Estado: {formatearEstadoMascota(mascota.estado)}
                    </p>
                </div>

                {/* Contacto y solicitud de adopción (solo modo público). */}
                {!esAdmin && (
                    <>
                        <p className="detalle-mascota__contacto">
                            ¿Tienes alguna duda o quieres saber más sobre{" "}
                            {mascota.nombre}?{" "}
                            <Link to="/contacto">Contacta con nosotros</Link>
                        </p>

                        {mascota.estado === "disponible" && (
                            <SolicitudAdopcion mascota={mascota} />
                        )}
                    </>
                )}

            </section>
        </div>
    );
}

export default DetalleMascota;
