
import { Link } from "react-router";
import "./MascotaCard.scss";

// Recibe una mascota y la representa.
function MascotaCard({ mascota }) {
    // Formatea el texto de tamaño para mostrarlo correctamente.
    const formatearTamano = (tamano) => {
        const tamanos = {
            pequeno: "Pequeño",
            mediano: "Mediano",
            grande: "Grande",
        };

        return tamanos[tamano] || tamano;
    };

    return (
        <article className="mascota-card">

            {/* Imagen de la mascota o imagen alternativa. */}
            <div className="mascota-card__imagen">
                {mascota.imagenUrl ? (
                    <img
                        src={mascota.imagenUrl}
                        alt={mascota.nombre}
                    />
                ) : (
                    <span>Sin fotografía</span>
                )}
            </div>

            {/* Información de la mascota. */}
            <div className="mascota-card__contenido">
                <h2>{mascota.nombre}</h2>

                <p>
                    {mascota.especie?.nombre} · {mascota.raza || "Sin raza"}
                </p>

                <div className="mascota-card__detalles">
                    <span>{mascota.sexo}</span>
                    <span>{formatearTamano(mascota.tamano)}</span>
                </div>

                {/* Enlace a la ficha individual. */}
                <Link className="mascota-card__boton" to={`/mascotas/${mascota.id}`}>
                    Ver detalles
                </Link>
            </div>

        </article>
    );
}

export default MascotaCard;
