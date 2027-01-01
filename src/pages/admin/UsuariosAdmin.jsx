import { useEffect, useState } from "react";

import { getUsuariosAdmin } from "../../servicios/usuario.service.js";
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";
import Paginacion from "../../components/common/Paginacion.jsx";

import "./UsuariosAdmin.scss";

const LIMITE_USUARIOS = 10;

function UsuariosAdmin() {
    // Estado del listado.
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // Estado de la paginación.
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [total, setTotal] = useState(0);

    // Obtener usuarios del backend.
    useEffect(() => {
        const cargarUsuarios = async () => {
            try {
                setCargando(true);
                setError("");

                const data = await getUsuariosAdmin({
                    pagina,
                    limite: LIMITE_USUARIOS
                });

                setUsuarios(data.usuarios);
                setTotal(data.total);
                setTotalPaginas(data.totalPaginas);
            } catch (error) {
                console.error("Error cargando usuarios:", error);
                setError(
                    obtenerMensajeError(
                        error,
                        "No se han podido cargar los usuarios."
                    )
                );
            } finally {
                setCargando(false);
            }
        };

        cargarUsuarios();
    }, [pagina]);

    return (
        <section className="admin-usuarios">

            {/* Encabezado. */}
            <header className="admin-usuarios__cabecera">
                <h1>Usuarios registrados</h1>
                <p>
                    Consulta los usuarios registrados en la protectora.
                </p>
            </header>

            {/* Total de usuarios. */}
            <div className="admin-usuarios__resumen">
                <span>Total de usuarios</span>
                <strong>{total}</strong>
            </div>

            {/* Errores del listado. */}
            {error && (
                <p className="admin-usuarios__error" role="alert">{error}</p>
            )}

            {/* Listado de usuarios. */}
            {cargando ? (
                <p className="admin-usuarios__mensaje">
                    Cargando usuarios...
                </p>
            ) : error ? null : usuarios.length === 0 ? (
                <p className="admin-usuarios__mensaje">
                    No hay usuarios registrados.
                </p>
            ) : (
                <div className="admin-usuarios__tabla-contenedor">
                    <table className="admin-usuarios__tabla">
                        <thead>
                            <tr>
                                <th scope="col">Nombre y apellidos</th>
                                <th scope="col">Email</th>
                                <th scope="col">Teléfono</th>
                                <th scope="col">Rol</th>
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map((usuario) => (
                                <tr key={usuario.id}>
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
                                        <span className="admin-usuarios__rol">
                                            {usuario.rol.nombre}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Paginación. */}
            {!cargando && !error && totalPaginas > 1 && (
                <Paginacion
                    pagina={pagina}
                    totalPaginas={totalPaginas}
                    setPagina={setPagina}
                    ariaLabel="Paginación de usuarios"
                />
            )}

        </section>
    );
}

export default UsuariosAdmin;
