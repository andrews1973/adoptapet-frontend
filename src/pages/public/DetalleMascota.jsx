// Componentes y hooks de React Router para navegar y obtener parámetros de la URL.
import { Link, useNavigate, useParams } from "react-router";

// Hook personalizado para obtener los datos de una mascota.
import useMascota from "../../hooks/useMascota.js";

// Helpers para calcular y formatear los datos de la mascota.
import calcularEdad from "../../helpers/calcularEdad.js";
import formatearEstadoMascota from "../../helpers/formatearEstadoMascota.js";
import formatearSexo from "../../helpers/formatearSexo.js";
import formatearTamano from "../../helpers/formatearTamano.js";

// Componente que permite solicitar la adopción de una mascota.
import SolicitudAdopcion from "../../components/mascotas/SolicitudAdopcion.jsx";

// Estilos específicos de la página de detalle de mascota.
import "./DetalleMascota.scss";

function DetalleMascota({ modo = "publico" }) {

    // Recuperar el ID de la mascota desde los parámetros de la URL.
    const { id } = useParams();

    // Obtener la mascota y los estados de carga y error mediante el hook.
    const { mascota, cargando, error } = useMascota(id);

    // Permite navegar a otras páginas de la aplicación.
    const navigate = useNavigate();

    // Determinar si la ficha se muestra en administración.
    const esAdmin = modo === "admin";

    // Volver siempre a la página anterior del historial.
    const handleVolver = () => {
        navigate(-1);
    };

    // Mostrar un mensaje mientras se cargan los datos.
    if (cargando) {
        return <p>Cargando información de la mascota...</p>;
    }

    // Mostrar el error si falla la consulta.
    if (error) {
        return <p role="alert">{error}</p>;
    }

    // Comprobar si no se ha encontrado la mascota.
    if (!mascota) {
        return <p>Mascota no encontrada.</p>;
    }

    return (
        <div className="detalle-mascota">

            {/* Botón para volver a la página anterior. */}
            <button type="button" onClick={handleVolver}>
                Volver
            </button>

            <section className="detalle-mascota__contenido">

                {/* Imagen principal de la mascota. */}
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

                {/* Información general de la mascota. */}
                <div className="detalle-mascota__informacion">
                    <h1>{mascota.nombre}</h1>

                    <p className="detalle-mascota__especie">
                        {mascota.especie?.nombre}
                        {" · "}
                        {mascota.raza || "Sin raza"}
                    </p>

                    {/* Características principales. */}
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

                        {/* Mostrar datos adicionales únicamente en administración. */}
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

                    {/* Descripción de la mascota. */}
                    <div className="detalle-mascota__descripcion">
                        <h2>Sobre {mascota.nombre}</h2>
                        <p>{mascota.descripcion}</p>
                    </div>

                    {/* Estado actual de la mascota. */}
                    <p className="detalle-mascota__estado">
                        Estado: {formatearEstadoMascota(mascota.estado)}
                    </p>
                </div>

                {/* Contacto y solicitud de adopción únicamente en modo público. */}
                {!esAdmin && (
                    <>
                        <p className="detalle-mascota__contacto">
                            ¿Tienes alguna duda o quieres saber más sobre{" "}
                            {mascota.nombre}?{" "}
                            <Link to="/contacto">Contacta con nosotros</Link>
                        </p>

                        {/* Solo permitir solicitudes si la mascota está disponible. */}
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
