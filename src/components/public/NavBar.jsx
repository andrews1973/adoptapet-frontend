
import { Link } from "react-router";

function NavBar({ autenticado, usuario, onLogout }) {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar__logo">
                AdoptaPet
            </Link>

            <div className="navbar__enlaces">
                <Link to="/">Inicio</Link>

                {!autenticado ? (
                    <>
                        <Link to="/login">Iniciar sesión</Link>
                        <Link to="/registro">Registrarse</Link>
                    </>
                ) : (
                    <>
                        {usuario?.rol === "usuario" && (
                            <Link to="/mis-solicitudes">Mis solicitudes</Link>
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

