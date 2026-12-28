
import { NavLink } from "react-router";

import "./NavBar.scss";

function NavBar({ autenticado, usuario, onLogout }) {
    return (
        <nav className="navbar">
            <NavLink to="/" end className="navbar__logo">
                <img src="https://res.cloudinary.com/rntlqzwx/image/upload/v1798390661/adoptapet-logo.jpg" alt="logo" />
                Adopta<span>Pet</span>
            </NavLink>

            <div className="navbar__enlaces">
                <NavLink to="/" end>Inicio</NavLink>
                <NavLink to="/mascotas">Mascotas</NavLink>

                {!autenticado ? (
                    <>
                        <NavLink to="/login">Iniciar sesión</NavLink>
                        <NavLink to="/registro">Registrarse</NavLink>
                    </>
                ) : (
                    <>
                        {usuario?.rol === "usuario" && (
                            <NavLink to="/mis-solicitudes">
                                Mis solicitudes
                            </NavLink>
                        )}

                        {usuario?.rol === "admin" && (
                            <NavLink to="/admin">Administración</NavLink>
                        )}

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


