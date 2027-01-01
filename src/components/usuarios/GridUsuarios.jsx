import UsuarioCard from "./UsuarioCard.jsx";
import "./GridUsuarios.scss";

// Componente que representa una colección de usuarios mediante una tabla.
function GridUsuarios({ usuarios }) {
    return (
        <div className="grid-usuarios">
            <table className="grid-usuarios__tabla">
                <thead>
                    <tr>
                        <th scope="col">Nombre y apellidos</th>
                        <th scope="col">Email</th>
                        <th scope="col">Teléfono</th>
                        <th scope="col">Rol</th>
                    </tr>
                </thead>
                <tbody>

                    {/* Recorremos el array de usuarios y creamos una fila para cada uno. */}
                    {usuarios.map((usuario) => (
                        <UsuarioCard
                            key={usuario.id} // Identificador único que React utiliza para cada fila.
                            usuario={usuario}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default GridUsuarios;
