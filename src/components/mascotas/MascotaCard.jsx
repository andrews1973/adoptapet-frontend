

import { Link } from "react-router";
import "./MascotaCard.scss";

function MascotaCard({
    mascota,
    modo = "publico",
    onEditar,
    onEliminar,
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

    return (
        <article className={`mascota-card ${modo === "admin" ? "mascota-card--admin" : ""}`}>
            <div className="mascota-card__imagen">
                {mascota.imagenUrl ? (
                    <img src={mascota.imagenUrl} alt={mascota.nombre} />
                ) : (
                    <span>Sin fotografía</span>
                )}
            </div>

            <div className="mascota-card__contenido">
                <h2>{mascota.nombre}</h2>

                <p>
                    {mascota.especie?.nombre} · {mascota.raza || "Sin raza"}
                </p>

                <div className="mascota-card__detalles">
                    <span>{mascota.sexo}</span>
                    <span>{formatearTamano(mascota.tamano)}</span>
                </div>

                {/* Información adicional exclusiva del administrador. */}
                {modo === "admin" && (
                    <div className="mascota-card__datos-admin">
                        <p className="mascota-card__estado">
                             <strong>Estado:</strong> {mascota.estado}
                        </p>

                        <p>
                             <strong>Código:</strong> {mascota.codigoIdentificacion}
                        </p>

                        <p>
                             <strong>Microchip:</strong> {mascota.microchip || "Sin microchip"}
                        </p>
                    </div>
                )}

                <Link
                    className="mascota-card__boton"
                    to={`/mascotas/${mascota.id}`}
                >
                    Ver ficha
                </Link>

                {/* Acciones administrativas. */}
                {modo === "admin" && (onEditar || onEliminar) && (
                    <div className="mascota-card__acciones">
                        {onEditar && (
                            <button
                                type="button"
                                onClick={() => onEditar(mascota)}
                            >
                                Editar
                            </button>
                        )}

                        {onEliminar && mascota.estado !== "inactiva" && (
                            <button
                                type="button"
                                onClick={() => onEliminar(mascota)}
                            >
                                Dar de baja
                            </button>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

export default MascotaCard;
