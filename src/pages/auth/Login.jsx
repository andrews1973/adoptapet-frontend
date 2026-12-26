
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import useForm from "../../hooks/useForm.js";
import { iniciarSesionFirebase } from "../../servicios/auth.service.js";

import "./Login.scss";

import useAuth from "../../hooks/useAuth.js";

const Login = () => {

    const { recargarPerfil } = useAuth();
    const navigate = useNavigate();

    const {
        valores: formulario,
        handleChange,
        resetForm
    } = useForm({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    // Iniciamos sesión con Firebase.
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMensaje("");

        try {
            setCargando(true);

            // Iniciamos sesión en Firebase.
            await iniciarSesionFirebase(
                formulario.email,
                formulario.password
            );

            // Recuperamos el perfil desde PostgreSQL.
            const usuario = await recargarPerfil();

            if (!usuario) {
                setError("No se ha podido recuperar el perfil del usuario");
                return;
            }

            resetForm();

            // Redirigimos según el rol del usuario.
            if (usuario.rol === "admin") {
                navigate("/admin", { replace: true });
            } else {
                navigate("/", { replace: true });
            }

/*
            console.log("Usuario autenticado:", auth.currentUser);
            console.log("UID:", auth.currentUser.uid);
*/

        } catch (error) {
            console.error("Error en el inicio de sesión:", error);

            if (
                error.code === "auth/invalid-credential" ||
                error.code === "auth/user-not-found" ||
                error.code === "auth/wrong-password"
            ) {
                setError("El correo electrónico o la contraseña no son correctos");
            } else if (error.code === "auth/invalid-email") {
                setError("El correo electrónico no es válido");
            } else if (error.code === "auth/too-many-requests") {
                setError("Demasiados intentos. Inténtalo más tarde");
            } else {
                setError("No se ha podido iniciar sesión");
            }

        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="login">

            <section className="login__contenedor">

                <h1>Iniciar sesión</h1>

                <p>Accede a tu cuenta para gestionar tus solicitudes de adopción.</p>

                <form onSubmit={handleSubmit}>

                    <div className="login__campo">
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formulario.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="login__campo">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formulario.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && (
                        <p className="login__error">{error}</p>
                    )}

                    {mensaje && (
                        <p className="login__mensaje">{mensaje}</p>
                    )}

                    <button type="submit" disabled={cargando}>
                        {cargando ? "Iniciando sesión..." : "Entrar"}
                    </button>

                </form>

                <p className="login__registro">
                    ¿Todavía no tienes cuenta? <Link to="/registro">Regístrate</Link>
                </p>

            </section>

        </main>
    );
};

export default Login;
