
import { useEffect, useState } from "react";

import { getMascotas } from "../../servicios/mascota.service.js";
import { getEspecies } from "../../servicios/especie.service.js";
import FiltrosMascotas from "../../components/mascotas/FiltrosMascotas.jsx";
import GridMascotas from "../../components/mascotas/GridMascotas.jsx";
import PaginacionMascotas from "../../components/mascotas/PaginacionMascotas.jsx";

import useAuth from "../../hooks/useAuth.js";

import "./Catalogo.scss";

function Catalogo() {
    const [mascotas, setMascotas] = useState([]);

    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(0);

    // Valores que el usuario introduce en los controles.
    const [nombre, setNombre] = useState("");

    const [especies, setEspecies] = useState([]);
    const [especieId, setEspecieId] = useState("");
    const [sexo, setSexo] = useState("");
    const [tamano, setTamano] = useState("");
    const [edadMin, setEdadMin] = useState("");
    const [edadMax, setEdadMax] = useState("");
    const [microchip, setMicrochip] = useState("");

    // Filtros que se enviarán al backend.
    const [filtrosAplicados, setFiltrosAplicados] = useState({});

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    // Comprueba que la edad máxima no sea inferior a la mínima.
    const rangoEdadInvalido =
        edadMin !== "" &&
        edadMax !== "" &&
        Number(edadMax) < Number(edadMin);

    const { usuario, autenticado } = useAuth();

    useEffect(() => {
        // Obtiene las especies al montar el componente.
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

    // Consulta las mascotas cuando se aplican filtros o cambia la página.
    useEffect(() => {
        const cargarMascotas = async () => {
            try {
                setCargando(true);
                setError(null);

                const data = await getMascotas(
                    filtrosAplicados,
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
    }, [pagina, filtrosAplicados]);

    // Aplica los filtros cuando el usuario pulsa Buscar.
    const handleBuscar = (e) => {
        e.preventDefault();

        if (rangoEdadInvalido) {
            return;
        }

        const filtros = {};

        if (nombre.trim() !== "") {
            filtros.nombre = nombre.trim();
        }

        if (especieId !== "") {
            filtros.especieId = Number(especieId);
        }

        if (sexo !== "") {
            filtros.sexo = sexo;
        }

        if (tamano !== "") {
            filtros.tamano = tamano;
        }

        if (edadMin !== "") {
            filtros.edadMin = Number(edadMin);
        }

        if (edadMax !== "") {
            filtros.edadMax = Number(edadMax);
        }

        if (microchip !== "") {
            filtros.microchip = microchip;
        }

        setPagina(1);
        setFiltrosAplicados(filtros);
    };

    // Limpia los controles y recupera todas las mascotas disponibles.
    const handleLimpiar = () => {
        setNombre("");
        setEspecieId("");
        setSexo("");
        setTamano("");
        setEdadMin("");
        setEdadMax("");
        setMicrochip("");

        setPagina(1);
        setFiltrosAplicados({});
    };

    return (
        <main className="catalogo">
            {autenticado && (
                <div className="catalogo__bienvenida">
                    <p>¡Bienvenido/a, {usuario?.nombre}!</p>
                </div>
            )}

            <h1>Encuentra a tu compañero</h1>

            <form onSubmit={handleBuscar}>
                {/* Buscador por nombre. */}
                <div className="catalogo__buscador">
                    <label htmlFor="buscar-mascota">
                        Buscar mascota por nombre
                    </label>

                    <input
                        type="search"
                        id="buscar-mascota"
                        placeholder="Escribe el nombre de una mascota..."
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                </div>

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
                    microchip={microchip}
                    setMicrochip={setMicrochip}
                />

                {rangoEdadInvalido && (
                    <p className="catalogo__error-filtro" role="alert">
                        La edad máxima no puede ser inferior a la edad mínima.
                    </p>
                )}

                {/* Acciones de búsqueda. */}
                <div className="catalogo__acciones-busqueda">
                    <button type="submit" disabled={rangoEdadInvalido}>
                        Buscar
                    </button>

                    <button type="button" onClick={handleLimpiar}>
                        Limpiar filtros
                    </button>
                </div>
            </form>

            {/* Resultados de la búsqueda. */}
            <section className="catalogo__resultados" aria-live="polite">
                {cargando ? (
                    <p>Cargando mascotas...</p>
                ) : error ? (
                    <p role="alert">{error}</p>
                ) : mascotas.length === 0 ? (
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
            </section>
        </main>
    );
}

export default Catalogo;



