
import "./FiltrosMascotas.scss";

function FiltrosMascotas({
    especies,
    nombre,
    setNombre,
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
    microchip,
    setMicrochip,
    modo = "publico",
    estado,
    setEstado,
}) {
    return (
        <div className={`filtros-mascotas filtros-mascotas--${modo}`}>

            {/* Filtro por nombre */}
            <div className="filtros-mascotas__campo">
                <label htmlFor="buscar-mascota">
                    Buscar mascota por nombre:
                </label>

                <input
                    type="search"
                    id="buscar-mascota"
                    placeholder="Escribe el nombre de una mascota..."
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />
            </div>

            {/* Filtro por especie */}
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

            {/* Filtro por microchip */}
            <div className="filtros-mascotas__campo">
                <label htmlFor="microchip">Microchip:</label>

                <select
                    id="microchip"
                    value={microchip}
                    onChange={(e) => setMicrochip(e.target.value)}
                >
                    <option value="">Todos</option>
                    <option value="si">Con microchip</option>
                    <option value="no">Sin microchip</option>
                </select>
            </div>

            {/* Filtro por estado: exclusivo de administración */}
            {modo === "admin" && (
                <div className="filtros-mascotas__campo">
                    <label htmlFor="estado">Estado:</label>

                    <select
                        id="estado"
                        value={estado}
                        onChange={(e) => setEstado(e.target.value)}
                    >
                        <option value="">Todos</option>
                        <option value="disponible">Disponibles</option>
                        <option value="adoptada">Adoptadas</option>
                        <option value="inactiva">Inactivas</option>
                    </select>
                </div>
            )}

        </div>
    );
}

export default FiltrosMascotas;


