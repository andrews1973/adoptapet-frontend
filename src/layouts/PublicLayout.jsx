
import { Outlet, useNavigate } from "react-router";
import NavBar from "../components/public/NavBar.jsx";
import useAuth from "../hooks/useAuth.js";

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
            <NavBar />

            {autenticado && (
                <button onClick={handleLogout}>
                    Cerrar sesión
                </button>
            )}

            <main className="public-layout__main">
                <Outlet />
            </main>

            <footer className="public-layout__footer">
                <p>AdoptaPet · Encuentra a tu compañero ideal</p>
            </footer>
        </div>
    );
}

export default PublicLayout;
