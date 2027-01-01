import { Link } from "react-router";
import "./MascotaCard.scss";

// Componente que muestra la información de una mascota y sus acciones.
function MascotaCard({
    mascota, // Datos de la mascota.
    modo = "publico", // Determina si se muestra en modo público o administración.
    onEditar,
    onEliminar,
    onActivar,
}) {
    // Convierte el tamaño de la mascota a un texto legible.
    const formatearTamano = (tamano) => {
        const tamanos = {
            pequeno: "Pequeño",
            mediano: "Mediano",
            grande: "Grande",
        };

        return tamanos[tamano] || tamano;
    };

    // Ruta par ver de la ficha según el modo: administración o público.
    // si es admin ver ficha no manda a /admin/mascotas/${mascota.id} y si es publico no manda a `/mascotas/${mascota.id}`
    const rutaFicha =
        modo === "admin"
            ? `/admin/mascotas/${mascota.id}`
            : `/mascotas/${mascota.id}`;

    return (
        <article
            className={`mascota-card ${modo === "admin" ? "mascota-card--admin" : ""
                }`}
        >
            {/* Mostramos la Imagen de la mascota o un mensaje si no tiene fotografía. */}
            <div className="mascota-card__imagen">
                {mascota.imagenUrl ? (
                    <img src={mascota.imagenUrl} alt={mascota.nombre} />
                ) : (
                    <span>Sin fotografía</span>
                )}
            </div>

            {/* Información general de la mascota. */}
            <div className="mascota-card__contenido">
                <h2>{mascota.nombre}</h2>

                <p>
                    {mascota.especie?.nombre} · {mascota.raza || "Sin raza"}
                </p>

                <div className="mascota-card__detalles">
                    <span>{mascota.sexo}</span>
                    <span>{formatearTamano(mascota.tamano)}</span>
                </div>

                {/* si el modo es publico permite acceder a la ficha de la mascota. */}
                {modo !== "admin" && (
                    <Link
                        className="mascota-card__boton"
                        to={rutaFicha}
                    >
                        Ver ficha
                    </Link>
                )}
            </div>

            {/* Información adicional visible únicamente para administración. */}
            {modo === "admin" && (
                <div className="mascota-card__datos-admin">
                    <p>
                        <strong>Estado:</strong> {mascota.estado}
                    </p>

                    <p>
                        <strong>Código:</strong>{" "}
                        {mascota.codigoIdentificacion}
                    </p>

                    <p>
                        <strong>Microchip:</strong>{" "}
                        {mascota.microchip || "Sin microchip"}
                    </p>
                </div>
            )}

            {/* Acciones disponibles únicamente en modo administración. */}
            {modo === "admin" && (
                <div className="mascota-card__acciones">
                    <Link
                        className="mascota-card__boton"
                        to={rutaFicha}
                    >
                        Ver ficha
                    </Link>

                    {/* Muestra el botón si el padre proporciona onEditar. */}
                    {onEditar && (
                        <button
                            type="button"
                            className="mascota-card__accion-editar"
                            onClick={() => onEditar(mascota)}
                        >
                            Editar
                        </button>
                    )}

                    {/* Permite dar de baja únicamente mascotas disponibles. */}
                    {onEliminar && mascota.estado === "disponible" && (
                        <button
                            type="button"
                            className="mascota-card__accion-eliminar"
                            onClick={() => onEliminar(mascota)}
                        >
                            Dar de baja
                        </button>
                    )}

                    {/* Permite reactivar mascotas inactivas. */}
                    {onActivar && mascota.estado === "inactiva" && (
                        <button
                            type="button"
                            className="mascota-card__accion-editar"
                            onClick={() => onActivar(mascota)}
                        >
                            Dar de alta
                        </button>
                    )}
                </div>
            )}
        </article>
    );
}

export default MascotaCard;