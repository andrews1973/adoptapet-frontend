import { NavLink } from "react-router";

import "./NavBar.scss";

// Barra de navegación principal de la aplicación.
function NavBar({ autenticado, usuario, onLogout }) {
    return (
        <nav className="navbar">

            {/* Logo de AdoptaPet. Al hacer clic, vuelve a la página de inicio. */}
            <NavLink to="/" end className="navbar__logo">
                <img
                    src="https://res.cloudinary.com/rntlqzwx/image/upload/v1798390661/adoptapet-logo.jpg"
                    alt="logo"
                />
                Adopta<span>Pet</span>
            </NavLink>

            {/* Enlaces de navegación. Se muestran según el estado de autenticación y el rol. */}
            <div className="navbar__enlaces">

                {/* Enlaces públicos disponibles para todos los visitantes. */}
                <NavLink to="/" end>Inicio</NavLink>
                <NavLink to="/mascotas">Mascotas</NavLink>
                <NavLink to="/contacto">Contacto</NavLink>

                {/* Si el usuario no ha iniciado sesión, muestra las opciones de acceso. */}
                {!autenticado ? (
                    <>
                        <NavLink to="/login">Iniciar sesión</NavLink>
                        <NavLink to="/registro">Registrarse</NavLink>
                    </>
                ) : (
                    <>
                        {/* Los usuarios normales pueden consultar sus solicitudes de adopción. */}
                        {usuario?.rol === "usuario" && (
                            <NavLink to="/mis-solicitudes">
                                Mis solicitudes
                            </NavLink>
                        )}

                        {/* Los administradores pueden acceder al panel de administración. */}
                        {usuario?.rol === "admin" && (
                            <NavLink to="/admin">Administración</NavLink>
                        )}

                        {/* Ejecuta la función de cierre de sesión recibida mediante props. */}
                        <button onClick={onLogout}>
                            Cerrar sesión
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default NavBar;



