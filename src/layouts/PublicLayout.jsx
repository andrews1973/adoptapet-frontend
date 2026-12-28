
import { Outlet, useNavigate } from "react-router";
import NavBar from "../components/public/NavBar.jsx";
import useAuth from "../hooks/useAuth.js";

import "./PublicLayout.scss";

function PublicLayout() {

    const { usuario, autenticado, cerrarSesion } = useAuth();
    const navigate = useNavigate();

    // Cerramos la sesión y volvemos al catálogo.
    const handleLogout = async () => {
        await cerrarSesion();
        navigate("/", { replace: true });
    };

    return (
        <div className="public-layout">
            <NavBar
                usuario={usuario}
                autenticado={autenticado}
                onLogout={handleLogout}
            />

            <main className="public-layout__main">
                <Outlet />
                 <img className="public-layout__main__img" src="https://res.cloudinary.com/rntlqzwx/image/upload/v1798391039/adoptapet-logo-letras.png" alt="adoptapet" />
            </main>

            <footer className="public-layout__footer">
                <p>AdoptaPet · Encuentra a tu compañero ideal</p>
            </footer>
        </div>
    );
}

export default PublicLayout;

