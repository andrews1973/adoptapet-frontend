
import { useState } from "react";
import useForm from "../../hooks/useForm.js";
import useAuth from "../../hooks/useAuth.js";
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";
import { registrarEnFirebase, registrarPerfil } from "../../servicios/auth.service.js";

import "./Registro.scss";

const Registro = () => {

    const {
        valores: formulario,
        handleChange,
        resetForm
    } = useForm({
        nombre: "",
        apellidos: "",
        email: "",
        telefono: "",
        password: "",
        confirmarPassword: ""
    });

    const { recargarPerfil } = useAuth();

    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    // Actualizamos los campos del formulario.

    // Registramos al usuario.
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMensaje("");

        if (formulario.password !== formulario.confirmarPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        if (formulario.password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        try {
            setCargando(true);

            // Creamos la cuenta en Firebase.
            const usuarioFirebase = await registrarEnFirebase(
                formulario.email,
                formulario.password
            );

            // Obtenemos el token de Firebase.
            const token = await usuarioFirebase.getIdToken();

            // Enviamos los datos del perfil a PostgreSQL.
            await registrarPerfil(
                {
                    nombre: formulario.nombre,
                    apellidos: formulario.apellidos,
                    email: formulario.email,
                    telefono: formulario.telefono
                },
                token
            );

            // Actualizamos el perfil en el contexto de autenticación.
            await recargarPerfil();

            setMensaje("Registro completado correctamente");

            resetForm();

        } catch (error) {
            console.error("Error en el registro:", error);

            if (error.code === "auth/email-already-in-use") {
                setError("Este correo electrónico ya está registrado");
            } else if (error.code === "auth/invalid-email") {
                setError("El correo electrónico no es válido");
            } else if (error.code === "auth/weak-password") {
                setError("La contraseña es demasiado débil");
            } else {
                setError(
                    obtenerMensajeError(
                        error,
                        "No se ha podido completar el registro"
                    )
                );
            }

        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="registro">

            <section className="registro__contenedor">

                <h1>Crear una cuenta</h1>

                <p>Regístrate para solicitar la adopción de una mascota.</p>

                <form onSubmit={handleSubmit}>

                    <div className="registro__campo">
                        <label htmlFor="nombre">Nombre</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            value={formulario.nombre}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="registro__campo">
                        <label htmlFor="apellidos">Apellidos</label>
                        <input
                            type="text"
                            id="apellidos"
                            name="apellidos"
                            value={formulario.apellidos}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="registro__campo">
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

                    <div className="registro__campo">
                        <label htmlFor="telefono">Teléfono</label>
                        <input
                            type="tel"
                            id="telefono"
                            name="telefono"
                            value={formulario.telefono}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="registro__campo">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formulario.password}
                            onChange={handleChange}
                            minLength={6}
                            required
                        />
                    </div>

                    <div className="registro__campo">
                        <label htmlFor="confirmarPassword">
                            Confirmar contraseña
                        </label>
                        <input
                            type="password"
                            id="confirmarPassword"
                            name="confirmarPassword"
                            value={formulario.confirmarPassword}
                            onChange={handleChange}
                            minLength={6}
                            required
                        />
                    </div>

                    {error && (
                        <p className="registro__error" role="alert">
                            {error}
                        </p>
                    )}

                    {mensaje && (
                        <p className="registro__mensaje" role="status">
                            {mensaje}
                        </p>
                    )}

                    <button type="submit" disabled={cargando}>
                        {cargando ? "Registrando..." : "Crear cuenta"}
                    </button>

                </form>

            </section>

        </div>
    );
};

export default Registro;

