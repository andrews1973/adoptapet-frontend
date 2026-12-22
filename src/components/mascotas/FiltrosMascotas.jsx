
// especies	Array con las especies recibidas del backend.
// especieId	ID de la especie seleccionada.
// setEspecieId	Función para actualizar la selección.
// la peticion sera GET /api/v1/mascotas?especieId=2&pagina=1&limite=9 en caso de gato
import "./FiltrosMascotas.scss";
function FiltrosMascotas({
    especies,
    especieId,
    setEspecieId,
    sexo,
    setSexo,
    tamano,
    setTamano,
    edadMin,
    setEdadMin,
    edadMax,
    setEdadMax,
}) {
    // Restablece todos los filtros a sus valores iniciales.
    const limpiarFiltros = () => {
        setEspecieId("");
        setSexo("");
        setTamano("");
        setEdadMin("");
        setEdadMax("");
    };

    return (
        <div className="filtros-mascotas">
            <div className="filtros-mascotas__campo">
                <label htmlFor="especie">Especie:</label>

                <select
                    id="especie"
                    value={especieId}
                    onChange={(e) => setEspecieId(e.target.value)}
                >
                    <option value="">Todas las especies</option>

                    {especies.map((especie) => (
                        <option key={especie.id} value={especie.id}>
                            {especie.nombre}
                        </option>
                    ))}
                </select>
            </div>

            {/* Filtro por sexo */}
            <div className="filtros-mascotas__campo">
                <label htmlFor="sexo">Sexo:</label>

                <select
                    id="sexo"
                    value={sexo}
                    onChange={(e) => setSexo(e.target.value)}
                >
                    <option value="">Todos</option>
                    <option value="macho">Macho</option>
                    <option value="hembra">Hembra</option>
                </select>
            </div>

            {/* Filtro por tamaño */}
            <div className="filtros-mascotas__campo">
                <label htmlFor="tamano">Tamaño:</label>

                <select
                    id="tamano"
                    value={tamano}
                    onChange={(e) => setTamano(e.target.value)}
                >
                    <option value="">Todos</option>
                    <option value="pequeno">Pequeño</option>
                    <option value="mediano">Mediano</option>
                    <option value="grande">Grande</option>
                </select>
            </div>

            {/* Filtro por edad mínima */}
            <div className="filtros-mascotas__campo">
                <label htmlFor="edadMin">Edad mínima:</label>

                <input
                    type="number"
                    id="edadMin"
                    min="0"
                    value={edadMin}
                    onChange={(e) => setEdadMin(e.target.value)}
                    placeholder="Edad mínima"
                />
            </div>

            {/* Filtro por edad máxima */}
            <div className="filtros-mascotas__campo">
                <label htmlFor="edadMax">Edad máxima:</label>

                <input
                    type="number"
                    id="edadMax"
                    min="0"
                    value={edadMax}
                    onChange={(e) => setEdadMax(e.target.value)}
                    placeholder="Edad máxima"
                />
            </div>

            {/* Botón para limpiar todos los filtros */}
            <button
                type="button"
                className="filtros-mascotas__limpiar"
                onClick={limpiarFiltros}
            >
                Limpiar filtros
            </button>
        </div>
    );
}

export default FiltrosMascotas;
