import "./Paginacion.scss";

// Componente reutilizable para navegar entre páginas.
// el componente recibe la página actual (pagina) el total de paginas (totalPaginas) y la función setPagina desde el componente padre mediante props
function Paginacion({
    pagina,
    totalPaginas,
    setPagina,
    ariaLabel = "Paginación" // para el atributo de accesibilidad aria-Label de HTML, por defecto Paginacion.
}) {
    return (
        // Navegación de paginación.
        <nav className="paginacion" aria-label={ariaLabel}>
            {/* Retrocede una página. Deshabilitado si estamos en la primera. */}
            <button
                type="button"
                onClick={() => setPagina(pagina - 1)}
                disabled={pagina === 1}
            >
                Anterior
            </button>

            {/* Muestra la página actual y el total de páginas. */}
            <span>
                Página {pagina} de {totalPaginas}
            </span>

            {/* Avanza una página. Deshabilitado si estamos en la última. */}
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
