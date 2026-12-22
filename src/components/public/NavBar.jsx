
import { Link } from "react-router";

function NavBar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar__logo">
                AdoptaPet
            </Link>

            <div className="navbar__enlaces">
                <Link to="/">Inicio</Link>
                <Link to="/login">Iniciar sesión</Link>
            </div>
        </nav>
    );
}

export default NavBar;
