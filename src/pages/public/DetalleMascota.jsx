
import { Link, useParams } from "react-router";
import useMascota from "../../hooks/useMascota.js";
import calcularEdad from "../../helpers/calcularEdad.js";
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
            <Link to="/" className="detalle-mascota__volver">
                ← Volver al catálogo
            </Link>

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
                </div>
            </section>
        </main>
    );
}

export default DetalleMascota;

