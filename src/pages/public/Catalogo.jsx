
import { useEffect, useState } from "react";

import { getMascotas } from "../../servicios/mascota.service.js";
import { getEspecies } from "../../servicios/especie.service.js";
import FiltrosMascotas from "../../components/mascotas/FiltrosMascotas.jsx";
import GridMascotas from "../../components/mascotas/GridMascotas.jsx";
import PaginacionMascotas from "../../components/mascotas/PaginacionMascotas.jsx";

import "./Catalogo.scss";

function Catalogo() {
    const [mascotas, setMascotas] = useState([]);

    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(0);

    // Cada estado guardará el valor seleccionado o introducido por el usuario
    const [especies, setEspecies] = useState([]);
    const [especieId, setEspecieId] = useState("");
    const [sexo, setSexo] = useState("");
    const [tamano, setTamano] = useState("");
    const [edadMin, setEdadMin] = useState("");
    const [edadMax, setEdadMax] = useState("");

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // Comprueba que la edad máxima no sea inferior a la mínima.
    const rangoEdadInvalido =
        edadMin !== "" &&
        edadMax !== "" &&
        Number(edadMax) < Number(edadMin);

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

    // Reinicia la paginación cuando cambia algún filtro.
    useEffect(() => {
        setPagina(1);
    }, [especieId, sexo, tamano, edadMin, edadMax]);

    useEffect(() => { // obtiene las mascotas y depende de pagina
        const cargarMascotas = async () => {

            // Si el rango de edad no es válido, no consultamos el backend.
            if (rangoEdadInvalido) {
                setMascotas([]);
                setTotalPaginas(0);
                setError(null);
                setCargando(false);
                return;
            }

            try {
                setCargando(true);
                setError(null);

                // Creamos un objeto con los filtros seleccionados.
                const filtros = {};

                // Solo enviamos especieId si hay una especie seleccionada.
                if (especieId !== "") {
                    filtros.especieId = Number(especieId);
                }

                // Solo enviamos sexo si hay uno seleccionado.
                if (sexo !== "") {
                    filtros.sexo = sexo;
                }

                // Solo enviamos tamaño si hay uno seleccionado.
                if (tamano !== "") {
                    filtros.tamano = tamano;
                }

                // Solo enviamos edad mínima si se ha introducido.
                if (edadMin !== "") {
                    filtros.edadMin = Number(edadMin);
                }

                // Solo enviamos edad máxima si se ha introducido.
                if (edadMax !== "") {
                    filtros.edadMax = Number(edadMax);
                }

                const data = await getMascotas(
                    filtros,
                    { pagina, limite: 9 }
                );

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
    }, [pagina, especieId, sexo, tamano, edadMin, edadMax]);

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
                sexo={sexo}
                setSexo={setSexo}
                tamano={tamano}
                setTamano={setTamano}
                edadMin={edadMin}
                setEdadMin={setEdadMin}
                edadMax={edadMax}
                setEdadMax={setEdadMax}
            />

            {rangoEdadInvalido && (
                <p className="catalogo__error-filtro" role="alert">
                    La edad máxima no puede ser inferior a la edad mínima.
                </p>
            )}

            {mascotas.length === 0 ? (
                <p className="catalogo__sin-resultados">
                    No se han encontrado mascotas con los filtros seleccionados.
                </p>
            ) : (
                <>
                    <GridMascotas mascotas={mascotas} />

                    {totalPaginas > 1 && (
                        <PaginacionMascotas
                            pagina={pagina}
                            totalPaginas={totalPaginas}
                            setPagina={setPagina}
                        />
                    )}
                </>
            )}
        </main>
    );
}

export default Catalogo;

