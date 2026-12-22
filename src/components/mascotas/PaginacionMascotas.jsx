
import "./PaginacionMascotas.scss";
function PaginacionMascotas({ pagina, totalPaginas, setPagina }) {
    return (
        <nav className="paginacion-mascotas" aria-label="Paginación del catálogo">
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
    );
}

export default PaginacionMascotas;
