import "./UsuarioCard.scss";

// Componente que muestra los datos de un usuario como una fila de la tabla.
function UsuarioCard({ usuario }) {
    return (
        <tr className="usuario-card">
            <td>
                {usuario.nombre} {usuario.apellidos}
            </td>
            <td>
                <a href={`mailto:${usuario.email}`}>
                    {usuario.email}
                </a>
            </td>
            <td>
                {usuario.telefono ? (
                    <a href={`tel:${usuario.telefono}`}>
                        {usuario.telefono}
                    </a>
                ) : (
                    "No facilitado"
                )}
            </td>
            <td>
                <span className="usuario-card__rol">
                    {usuario.rol.nombre}
                </span>
            </td>
        </tr>
    );
}

export default UsuarioCard;
