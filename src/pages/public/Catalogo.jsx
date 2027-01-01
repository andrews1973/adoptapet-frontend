
import { useEffect, useState } from "react";

import { getMascotas } from "../../servicios/mascota.service.js";
import { getEspecies } from "../../servicios/especie.service.js";
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";
import FiltrosMascotas from "../../components/mascotas/FiltrosMascotas.jsx";
import GridMascotas from "../../components/mascotas/GridMascotas.jsx";
import Paginacion from "../../components/common/Paginacion.jsx";

import useAuth from "../../hooks/useAuth.js";

import "./Catalogo.scss";

function Catalogo() {
    // Almacena las mascotas y los datos de paginación.
    const [mascotas, setMascotas] = useState([]);
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(0);

    // Estados de los campos de búsqueda.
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

    // Controla la carga y los posibles errores.
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // Comprueba que la edad máxima no sea inferior a la mínima.
    const rangoEdadInvalido =
        edadMin !== "" &&
        edadMax !== "" &&
        Number(edadMax) < Number(edadMin);

    // Obtiene los datos del usuario autenticado.
    const { usuario, autenticado } = useAuth();

    // Carga las especies al montar el componente.
    useEffect(() => {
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

    // Carga las mascotas cuando cambian los filtros o la página.
    useEffect(() => {
        const cargarMascotas = async () => {
            try {
                setCargando(true);
                setError("");

                // Solicita las mascotas con sus filtros y paginación.
                const data = await getMascotas(
                    filtrosAplicados,
                    { pagina, limite: 9 }
                );

                setMascotas(data.mascotas);
                setTotalPaginas(data.totalPaginas);

            } catch (error) {
                console.error("Error al obtener mascotas:", error);
                setError(
                    obtenerMensajeError(
                        error,
                        "No se pudieron cargar las mascotas."
                    )
                );
            } finally {
                setCargando(false);
            }
        };

        cargarMascotas();
    }, [pagina, filtrosAplicados]);

    // Aplica los filtros cuando el usuario pulsa Buscar.
    const handleBuscar = (e) => {
        e.preventDefault();

        // Evita buscar si el rango de edad no es válido.
        if (rangoEdadInvalido) {
            return;
        }

        // Construye el objeto con los filtros seleccionados.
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

        // Reinicia la paginación y aplica los nuevos filtros.
        setPagina(1);
        setFiltrosAplicados(filtros);
    };

    // Limpia los campos y recupera todas las mascotas disponibles.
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
        <div className="catalogo">
            {/* Muestra un saludo si el usuario está autenticado. */}
            {autenticado && (
                <div className="catalogo__bienvenida">
                    <p>¡Bienvenido/a, {usuario?.nombre}!</p>
                </div>
            )}

            <h1>Encuentra a tu compañero</h1>

            <form onSubmit={handleBuscar}>
                {/* Componente que muestra los campos de búsqueda. */}
                <FiltrosMascotas
                    especies={especies}
                    nombre={nombre}
                    setNombre={setNombre}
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

                {/* Muestra un error si el rango de edad no es válido. */}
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

            {/* Muestra los resultados de la búsqueda. */}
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
                        {/* Muestra las tarjetas de mascotas. */}
                        <GridMascotas mascotas={mascotas} />

                        {/* Muestra la paginación si hay más de una página. */}
                        {totalPaginas > 1 && (
                            <Paginacion
                                pagina={pagina}
                                totalPaginas={totalPaginas}
                                setPagina={setPagina}
                                ariaLabel="Paginación del catálogo"
                            />
                        )}
                    </>
                )}
            </section>
        </div>
    );
}

export default Catalogo;





