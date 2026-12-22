
import { Outlet } from "react-router";
import NavBar from "../components/public/NavBar.jsx";

function PublicLayout() {
    return (
        <div className="public-layout">
            <NavBar />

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