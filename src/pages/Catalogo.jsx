import { useEffect, useState } from "react";

import { getMascotas } from "../servicios/mascota.service.js";
import GridMascotas from "../components/mascotas/GridMascotas.jsx";

import "./Catalogo.scss";

function Catalogo() {
    const [mascotas, setMascotas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarMascotas = async () => {
            try {
                const data = await getMascotas();

                setMascotas(data.mascotas);
            } catch (error) {
                console.error("Error al obtener mascotas:", error);
                setError("No se pudieron cargar las mascotas.");
            } finally {
                setCargando(false);
            }
        };

        cargarMascotas();
    }, []);

    if (cargando) {
        return <p>Cargando mascotas...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <main className="catalogo">
            <h1>Encuentra a tu compañero</h1>

            {mascotas.length === 0 ? (
                <p>No hay mascotas disponibles.</p>
            ) : (
                <GridMascotas mascotas={mascotas} />
            )}
        </main>
    );
}

export default Catalogo;