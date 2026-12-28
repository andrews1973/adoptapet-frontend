
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import useForm from "../../hooks/useForm.js";
import {
    iniciarSesionFirebase,
    iniciarSesionGoogleFirebase,
    obtenerPerfilUsuario,
    registrarPerfil
} from "../../servicios/auth.service.js";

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

    // Redirigir según el rol del usuario.
    const redirigirUsuario = (usuario) => {
        if (usuario.rol === "admin") {
            navigate("/admin", { replace: true });
        } else {
            navigate("/", { replace: true });
        }
    };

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
            redirigirUsuario(usuario);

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

    // Iniciar sesión o registrarse mediante Google.
    const handleGoogle = async () => {
        setError("");
        setMensaje("");

        try {
            setCargando(true);

            // Autenticamos al usuario con Google.
            const usuarioFirebase = await iniciarSesionGoogleFirebase();

            // Obtenemos el token de Firebase.
            const token = await usuarioFirebase.getIdToken();

            try {
                // Comprobamos si ya existe un perfil en PostgreSQL.
                await obtenerPerfilUsuario(token);

            } catch (errorPerfil) {

                // Si no existe el perfil, lo creamos.
                if (errorPerfil.response?.status !== 403) {
                    throw errorPerfil;
                }

                // Obtenemos el nombre completo proporcionado por Google.
                const nombreCompleto = usuarioFirebase.displayName?.trim() || "";
                const partesNombre = nombreCompleto.split(/\s+/).filter(Boolean);

                const nombre = partesNombre.shift() || "Usuario";
                const apellidos = partesNombre.join(" ") || "No especificados";

                // Registramos el perfil en PostgreSQL.
                await registrarPerfil(
                    {
                        nombre,
                        apellidos,
                        email: usuarioFirebase.email,
                        telefono: ""
                    },
                    token
                );
            }

            // Recuperamos el perfil desde el contexto de autenticación.
            const usuario = await recargarPerfil();

            if (!usuario) {
                setError("No se ha podido recuperar el perfil del usuario");
                return;
            }

            // Redirigimos según el rol del usuario.
            redirigirUsuario(usuario);

        } catch (error) {
            console.error("Error en el acceso con Google:", error);

            if (error.code === "auth/popup-closed-by-user") {
                setError("Has cerrado la ventana de inicio de sesión");
            } else if (error.code === "auth/popup-blocked") {
                setError("El navegador ha bloqueado la ventana de Google");
            } else {
                setError(
                    error.response?.data?.msg ||
                    "No se ha podido iniciar sesión con Google"
                );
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

                <div className="login__separador">
                    <span>O</span>
                </div>

                <button
                    type="button"
                    className="login__google"
                    onClick={handleGoogle}
                    disabled={cargando}
                >
                    {cargando
                        ? "Conectando..."
                        : "Continuar con Google"}
                </button>

                <p className="login__registro">
                    ¿Todavía no tienes cuenta? <Link to="/registro">Regístrate</Link>
                </p>

            </section>

        </main>
    );
};

export default Login;

