// Hooks de React para gestionar los estados.
import { useState } from "react";

// Hooks personalizados para gestionar formularios y autenticación.
import useForm from "../../hooks/useForm.js";
import useAuth from "../../hooks/useAuth.js";

// Helper para obtener mensajes de error comprensibles.
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";

// Servicios para registrar al usuario en Firebase y PostgreSQL.
import { registrarEnFirebase, registrarPerfil } from "../../servicios/auth.service.js";

import "./Registro.scss";

const Registro = () => {

    // Inicializamos los campos del formulario y sus funciones de gestión.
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

    // Recuperamos la función para actualizar el perfil en el contexto.
    const { recargarPerfil } = useAuth();

    // Estados para controlar errores, mensajes y carga.
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    // Gestionar el envío del formulario de registro.
    const handleSubmit = async (e) => {

        // Evitamos que el formulario recargue la página.
        e.preventDefault();

        // Limpiamos los mensajes anteriores.
        setError("");
        setMensaje("");

        // Comprobamos que las contraseñas coincidan.
        if (formulario.password !== formulario.confirmarPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        // Comprobamos que la contraseña tenga al menos 6 caracteres.
        if (formulario.password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        try {
            // Activamos el indicador de carga.
            setCargando(true);

            // Creamos la cuenta del usuario en Firebase.
            const usuarioFirebase = await registrarEnFirebase(
                formulario.email,
                formulario.password
            );

            // Obtenemos el token de identificación de Firebase.
            const token = await usuarioFirebase.getIdToken();

            // Enviamos los datos personales al backend para crear el perfil en PostgreSQL.
            await registrarPerfil(
                {
                    nombre: formulario.nombre,
                    apellidos: formulario.apellidos,
                    email: formulario.email,
                    telefono: formulario.telefono
                },
                token
            );

            // Recuperamos el perfil creado y actualizamos el contexto de autenticación.
            await recargarPerfil();

            // Mostramos el mensaje de registro correcto.
            setMensaje("Registro completado correctamente");

            // Limpiamos los campos del formulario.
            resetForm();

        } catch (error) {
            console.error("Error en el registro:", error);

            // Identificamos algunos errores específicos de Firebase.
            if (error.code === "auth/email-already-in-use") {
                setError("Este correo electrónico ya está registrado");
            } else if (error.code === "auth/invalid-email") {
                setError("El correo electrónico no es válido");
            } else if (error.code === "auth/weak-password") {
                setError("La contraseña es demasiado débil");
            } else {
                // Para otros errores, mostramos un mensaje genérico o el del backend.
                setError(
                    obtenerMensajeError(
                        error,
                        "No se ha podido completar el registro"
                    )
                );
            }

        } finally {
            // Desactivamos el indicador de carga, haya terminado bien o con error.
            setCargando(false);
        }
    };

    return (
        <div className="registro">

            <section className="registro__contenedor">

                <h1>Crear una cuenta</h1>

                <p>Regístrate para solicitar la adopción de una mascota.</p>

                {/* Formulario que ejecuta handleSubmit al enviarse. */}
                <form onSubmit={handleSubmit}>

                    {/* Campo para introducir el nombre. */}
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

                    {/* Campo para introducir los apellidos. */}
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

                    {/* Campo para introducir el correo electrónico. */}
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

                    {/* Campo para introducir el teléfono (opcional). */}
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

                    {/* Campo para introducir la contraseña. */}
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

                    {/* Campo para confirmar la contraseña. */}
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

                    {/* Mostramos el error si existe. */}
                    {error && (
                        <p className="registro__error" role="alert">
                            {error}
                        </p>
                    )}

                    {/* Mostramos el mensaje de éxito si existe. */}
                    {mensaje && (
                        <p className="registro__mensaje" role="status">
                            {mensaje}
                        </p>
                    )}

                    {/* Desactivamos el botón mientras se procesa el registro. */}
                    <button type="submit" disabled={cargando}>
                        {cargando ? "Registrando..." : "Crear cuenta"}
                    </button>

                </form>

            </section>

        </div>
    );
};

export default Registro;