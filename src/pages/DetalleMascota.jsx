
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getMascotaById } from "../servicios/mascota.service.js";
import "./DetalleMascota.scss";

function DetalleMascota() {
    const { id } = useParams();

    const [mascota, setMascota] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarMascota = async () => {
            try {
                setCargando(true);
                setError(null);

                const data = await getMascotaById(id);
                setMascota(data.mascota);
            } catch (error) {
                console.error("Error cargando la mascota:", error);
                setError("No se ha podido cargar la información de la mascota.");
            } finally {
                setCargando(false);
            }
        };

        cargarMascota();
    }, [id]);

    // Formatea el tamaño para mostrarlo correctamente.
    const formatearTamano = (tamano) => {
        const tamanos = {
            pequeno: "Pequeño",
            mediano: "Mediano",
            grande: "Grande",
        };

        return tamanos[tamano] || tamano;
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
