
import { useEffect, useState } from "react";

import { getMascotas } from "../servicios/mascota.service.js";
import { getEspecies } from "../servicios/especie.service.js";
import FiltrosMascotas from "../components/mascotas/FiltrosMascotas.jsx";
import GridMascotas from "../components/mascotas/GridMascotas.jsx";

import "./Catalogo.scss";

function Catalogo() {
    const [mascotas, setMascotas] = useState([]);

    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(0);

    const [especies, setEspecies] = useState([]);
    const [especieId, setEspecieId] = useState("");

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // console.log(especies);
    console.log(especieId);

    useEffect(() => { // obtiene las especies y solamente necesitamos ejecutarla al montar el componente
        const cargarEspecies = async () => {
            try {
                const data = await getEspecies();

                setEspecies(data.especies);

            } catch (error) {
                console.error("Error al obtener especies:", error);
            }
        };

        cargarEspecies();
    }, []);

    useEffect(() => { // obtiene las mascotas y depende de pagina
        const cargarMascotas = async () => {
            try {
                setCargando(true);
                setError(null);

                // Solicitamos al backend la página actual.
                const data = await getMascotas(pagina, 9);

                setMascotas(data.mascotas);
                setTotalPaginas(data.totalPaginas);
            } catch (error) {
                console.error("Error al obtener mascotas:", error);
                setError("No se pudieron cargar las mascotas.");
            } finally {
                setCargando(false);
            }
        };

        cargarMascotas();
    }, [pagina]);

    if (cargando) {
        return <p>Cargando mascotas...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <main className="catalogo">
            <h1>Encuentra a tu compañero</h1>

            <FiltrosMascotas
                especies={especies}
                especieId={especieId}
                setEspecieId={setEspecieId}
            />

            {mascotas.length === 0 ? (
                <p>No hay mascotas disponibles.</p>
            ) : (
                <>
                    <GridMascotas mascotas={mascotas} />

                    {totalPaginas > 1 && (
                        <nav className="catalogo__paginacion">
                            <button
                                type="button"
                                onClick={() => setPagina(pagina - 1)}
                                disabled={pagina === 1}
                            >
                                Anterior
                            </button>

                            <span>
                                Página {pagina} de {totalPaginas}
                            </span>

                            <button
                                type="button"
                                onClick={() => setPagina(pagina + 1)}
                                disabled={pagina === totalPaginas}
                            >
                                Siguiente
                            </button>
                        </nav>
                    )}
                </>
            )}
        </main>
    );
}

export default Catalogo;
