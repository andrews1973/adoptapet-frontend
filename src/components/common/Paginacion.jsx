import "./Paginacion.scss";

function Paginacion({
    pagina,
    totalPaginas,
    setPagina,
    ariaLabel = "Paginación"
}) {
    return (
        <nav className="paginacion" aria-label={ariaLabel}>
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

export default Paginacion;
