
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import useForm from "../../hooks/useForm.js";
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";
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
                setError(
                    obtenerMensajeError(error, "No se ha podido iniciar sesión")
                );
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
                    obtenerMensajeError(
                        error,
                        "No se ha podido iniciar sesión con Google"
                    )
                );
            }

        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="login">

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
                        <p className="login__error" role="alert">
                            {error}
                        </p>
                    )}

                    {mensaje && (
                        <p className="login__mensaje" role="status">
                            {mensaje}
                        </p>
                    )}

                    <button type="submit" disabled={cargando}>
                        {cargando ? "Iniciando sesión..." : "Entrar"}
                    </button>

                </form>

                <div className="login__separador">
                    <span>O accede con <strong>Google</strong></span>
                </div>

                <button
                    type="button"
                    className="login__google"
                    onClick={handleGoogle}
                    disabled={cargando}
                >
                    <svg
                        className="login__google-icono"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                    >
                        <path
                            fill="#4285F4"
                            d="M43.6 24.5c0-1.6-.1-3.1-.4-4.6H24v8.7h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15.4Z"
                        />
                        <path
                            fill="#34A853"
                            d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.5H5.8v5.3A20 20 0 0 0 24 44Z"
                        />
                        <path
                            fill="#FBBC05"
                            d="M12.6 27.4a12 12 0 0 1 0-6.8v-5.3H5.8a20 20 0 0 0 0 17.4l6.8-5.3Z"
                        />
                        <path
                            fill="#EA4335"
                            d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.3l6.8 5.3c1.6-4.9 6.1-8.5 11.4-8.5Z"
                        />
                    </svg>

                    {cargando ? "Conectando..." : "Continuar con Google"}
                </button>

                <p className="login__registro">
                    ¿Todavía no tienes cuenta? <Link to="/registro">Regístrate</Link>
                </p>

            </section>

        </div>
    );
};

export default Login;

