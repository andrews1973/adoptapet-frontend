// no se usa todavia
function NavBarAdmin({ onLogout }) {
    return (
        <header className="navbar-admin">
            <h1>AdoptaPet</h1>
            <span>Panel de administración</span>

            <button onClick={onLogout}>
                Cerrar sesión
            </button>
        </header>
    );
}

export default NavBarAdmin;


