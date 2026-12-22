// especies	Array con las especies recibidas del backend.
// especieId	ID de la especie seleccionada.
// setEspecieId	Función para actualizar la selección.
// la peticion sera GET /api/v1/mascotas?especieId=2&pagina=1&limite=9 en caso de gato
function FiltrosMascotas({ especies, especieId, setEspecieId }) {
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
        </div>
    );
}

export default FiltrosMascotas;