import { Link } from "react-router";
import "./MascotaCard.scss";

function MascotaCard({
    mascota,
    modo = "publico",
    onEditar,
    onEliminar,
    onActivar,
}) {
    // Convierte el tamaño a un texto legible.
    const formatearTamano = (tamano) => {
        const tamanos = {
            pequeno: "Pequeño",
            mediano: "Mediano",
            grande: "Grande",
        };

        return tamanos[tamano] || tamano;
    };

    return (
        <article
            className={`mascota-card ${modo === "admin" ? "mascota-card--admin" : ""
                }`}
        >
            {/* Imagen de la mascota. */}
            <div className="mascota-card__imagen">
                {mascota.imagenUrl ? (
                    <img src={mascota.imagenUrl} alt={mascota.nombre} />
                ) : (
                    <span>Sin fotografía</span>
                )}
            </div>

            {/* Primer bloque: información de la mascota. */}
            <div className="mascota-card__contenido">
                <h2>{mascota.nombre}</h2>

                <p>
                    {mascota.especie?.nombre} · {mascota.raza || "Sin raza"}
                </p>

                <div className="mascota-card__detalles">
                    <span>{mascota.sexo}</span>
                    <span>{formatearTamano(mascota.tamano)}</span>
                </div>

                {/* Enlace público dentro de la tarjeta. */}
                {modo !== "admin" && (
                    <Link
                        className="mascota-card__boton"
                        to={`/mascotas/${mascota.id}`}
                    >
                        Ver ficha
                    </Link>
                )}
            </div>

            {/* Segundo bloque: información administrativa. */}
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

            {/* Tercer bloque: acciones administrativas. */}
            {modo === "admin" && (
                <div className="mascota-card__acciones">
                    <Link
                        className="mascota-card__boton"
                        to={`/mascotas/${mascota.id}`}
                    >
                        Ver ficha
                    </Link>

                    {onEditar && (
                        <button
                            type="button"
                            className="mascota-card__accion-editar"
                            onClick={() => onEditar(mascota)}
                        >
                            Editar
                        </button>
                    )}

                    {onEliminar && mascota.estado === "disponible" && (
                        <button
                            type="button"
                            className="mascota-card__accion-eliminar"
                            onClick={() => onEliminar(mascota)}
                        >
                            Dar de baja
                        </button>
                    )}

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