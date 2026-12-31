import { useState } from "react";

import useForm from "../../hooks/useForm.js";

import "./Contacto.scss";

// Asuntos disponibles en el formulario.
const ASUNTOS = [
    "Consulta general",
    "Sobre una mascota",
    "Proceso de adopción",
    "Voluntariado",
    "Otros"
];

// Valores iniciales del formulario.
const formularioInicial = {
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: ""
};

// Simula el envío del mensaje sin llamar al backend.
const enviarMensajeSimulado = () => {
    return new Promise((resolve) => {
        setTimeout(resolve, 700);
    });
};

function Contacto() {
    const {
        valores: formulario,
        handleChange,
        resetForm
    } = useForm(formularioInicial);

    // Estado del checkbox de privacidad.
    const [aceptoPrivacidad, setAceptoPrivacidad] = useState(false);

    // Errores de validación por campo.
    const [errores, setErrores] = useState({});

    const [cargando, setCargando] = useState(false);
    const [enviado, setEnviado] = useState(false);

    // Actualiza un campo y limpia su error.
    const handleCampoChange = (e) => {
        handleChange(e);
        setEnviado(false);

        if (errores[e.target.name]) {
            setErrores((erroresAnteriores) => ({
                ...erroresAnteriores,
                [e.target.name]: ""
            }));
        }
    };

    // Actualiza el checkbox de privacidad y limpia su error.
    const handlePrivacidadChange = (e) => {
        setAceptoPrivacidad(e.target.checked);
        setEnviado(false);

        if (errores.privacidad) {
            setErrores((erroresAnteriores) => ({
                ...erroresAnteriores,
                privacidad: ""
            }));
        }
    };

    // Valida los campos antes de enviar.
    const validarFormulario = () => {
        const nuevosErrores = {};

        const nombre = formulario.nombre.trim();
        const email = formulario.email.trim();
        const telefono = formulario.telefono.trim();
        const mensaje = formulario.mensaje.trim();

        if (nombre.length < 2) {
            nuevosErrores.nombre =
                "Introduce tu nombre (mínimo 2 caracteres).";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nuevosErrores.email =
                "Introduce un correo electrónico válido.";
        }

        if (telefono && !/^[0-9+\s()-]{6,20}$/.test(telefono)) {
            nuevosErrores.telefono =
                "Introduce un teléfono válido o déjalo vacío.";
        }

        if (!formulario.asunto) {
            nuevosErrores.asunto = "Selecciona un asunto.";
        }

        if (mensaje.length < 10) {
            nuevosErrores.mensaje =
                "Escribe un mensaje de al menos 10 caracteres.";
        }

        if (!aceptoPrivacidad) {
            nuevosErrores.privacidad =
                "Debes aceptar la política de privacidad para enviar el mensaje.";
        }

        return nuevosErrores;
    };

    // Enviar el formulario.
    const handleSubmit = async (e) => {
        e.preventDefault();

        const nuevosErrores = validarFormulario();

        setErrores(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) {
            setEnviado(false);
            return;
        }

        try {
            setCargando(true);

            // De momento el envío es simulado.
            await enviarMensajeSimulado();

            setEnviado(true);
            resetForm();
            setAceptoPrivacidad(false);
            setErrores({});
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="contacto">

            {/* Encabezado. */}
            <header className="contacto__cabecera">
                <h1>Contacto</h1>
                <p>
                    ¿Tienes dudas sobre una mascota o sobre el proceso de
                    adopción? Escríbenos y te responderemos lo antes posible.
                </p>
            </header>

            <div className="contacto__contenido">

                {/* Formulario de contacto. */}
                <section
                    className="contacto__formulario"
                    aria-labelledby="contacto-formulario-titulo"
                >
                    <h2 id="contacto-formulario-titulo">
                        Envíanos un mensaje
                    </h2>

                    {enviado && (
                        <p className="contacto__exito" role="status">
                            Mensaje enviado correctamente. Te responderemos lo
                            antes posible.
                        </p>
                    )}

                    <form onSubmit={handleSubmit} noValidate>

                        {/* Nombre. */}
                        <div className="contacto__campo">
                            <label htmlFor="contacto-nombre">
                                Nombre <span aria-hidden="true">*</span>
                            </label>

                            <input
                                type="text"
                                id="contacto-nombre"
                                name="nombre"
                                value={formulario.nombre}
                                onChange={handleCampoChange}
                                maxLength={100}
                                autoComplete="name"
                                aria-invalid={Boolean(errores.nombre)}
                                aria-describedby={
                                    errores.nombre
                                        ? "contacto-nombre-error"
                                        : undefined
                                }
                            />

                            {errores.nombre && (
                                <p
                                    className="contacto__error"
                                    id="contacto-nombre-error"
                                    role="alert"
                                >
                                    {errores.nombre}
                                </p>
                            )}
                        </div>

                        {/* Email. */}
                        <div className="contacto__campo">
                            <label htmlFor="contacto-email">
                                Correo electrónico{" "}
                                <span aria-hidden="true">*</span>
                            </label>

                            <input
                                type="email"
                                id="contacto-email"
                                name="email"
                                value={formulario.email}
                                onChange={handleCampoChange}
                                maxLength={150}
                                autoComplete="email"
                                aria-invalid={Boolean(errores.email)}
                                aria-describedby={
                                    errores.email
                                        ? "contacto-email-error"
                                        : undefined
                                }
                            />

                            {errores.email && (
                                <p
                                    className="contacto__error"
                                    id="contacto-email-error"
                                    role="alert"
                                >
                                    {errores.email}
                                </p>
                            )}
                        </div>

                        {/* Teléfono. */}
                        <div className="contacto__campo">
                            <label htmlFor="contacto-telefono">
                                Teléfono (opcional)
                            </label>

                            <input
                                type="tel"
                                id="contacto-telefono"
                                name="telefono"
                                value={formulario.telefono}
                                onChange={handleCampoChange}
                                maxLength={20}
                                autoComplete="tel"
                                aria-invalid={Boolean(errores.telefono)}
                                aria-describedby={
                                    errores.telefono
                                        ? "contacto-telefono-error"
                                        : undefined
                                }
                            />

                            {errores.telefono && (
                                <p
                                    className="contacto__error"
                                    id="contacto-telefono-error"
                                    role="alert"
                                >
                                    {errores.telefono}
                                </p>
                            )}
                        </div>

                        {/* Asunto. */}
                        <div className="contacto__campo">
                            <label htmlFor="contacto-asunto">
                                Asunto <span aria-hidden="true">*</span>
                            </label>

                            <select
                                id="contacto-asunto"
                                name="asunto"
                                value={formulario.asunto}
                                onChange={handleCampoChange}
                                aria-invalid={Boolean(errores.asunto)}
                                aria-describedby={
                                    errores.asunto
                                        ? "contacto-asunto-error"
                                        : undefined
                                }
                            >
                                <option value="">Selecciona un asunto</option>

                                {ASUNTOS.map((asunto) => (
                                    <option key={asunto} value={asunto}>
                                        {asunto}
                                    </option>
                                ))}
                            </select>

                            {errores.asunto && (
                                <p
                                    className="contacto__error"
                                    id="contacto-asunto-error"
                                    role="alert"
                                >
                                    {errores.asunto}
                                </p>
                            )}
                        </div>

                        {/* Mensaje. */}
                        <div className="contacto__campo">
                            <label htmlFor="contacto-mensaje">
                                Mensaje <span aria-hidden="true">*</span>
                            </label>

                            <textarea
                                id="contacto-mensaje"
                                name="mensaje"
                                value={formulario.mensaje}
                                onChange={handleCampoChange}
                                rows="5"
                                maxLength={1000}
                                placeholder="Escribe aquí tu mensaje..."
                                aria-invalid={Boolean(errores.mensaje)}
                                aria-describedby={
                                    errores.mensaje
                                        ? "contacto-mensaje-error"
                                        : undefined
                                }
                            />

                            {errores.mensaje && (
                                <p
                                    className="contacto__error"
                                    id="contacto-mensaje-error"
                                    role="alert"
                                >
                                    {errores.mensaje}
                                </p>
                            )}
                        </div>

                        {/* Política de privacidad. */}
                        <div className="contacto__privacidad">
                            <input
                                type="checkbox"
                                id="contacto-privacidad"
                                name="privacidad"
                                checked={aceptoPrivacidad}
                                onChange={handlePrivacidadChange}
                                aria-invalid={Boolean(errores.privacidad)}
                                aria-describedby={
                                    errores.privacidad
                                        ? "contacto-privacidad-error"
                                        : undefined
                                }
                            />

                            <label htmlFor="contacto-privacidad">
                                Acepto la política de privacidad y el
                                tratamiento de mis datos para responder a este
                                mensaje. <span aria-hidden="true">*</span>
                            </label>
                        </div>

                        {errores.privacidad && (
                            <p
                                className="contacto__error"
                                id="contacto-privacidad-error"
                                role="alert"
                            >
                                {errores.privacidad}
                            </p>
                        )}

                        <button type="submit" disabled={cargando}>
                            {cargando ? "Enviando..." : "Enviar mensaje"}
                        </button>

                    </form>
                </section>

                {/* Datos de contacto. */}
                <aside
                    className="contacto__datos"
                    aria-labelledby="contacto-datos-titulo"
                >
                    <h2 id="contacto-datos-titulo">Datos de contacto</h2>

                    <p className="contacto__datos-intro">
                        También puedes visitarnos o llamarnos. Estaremos
                        encantados de atenderte.
                    </p>

                    <ul className="contacto__lista">
                        <li>
                            <span className="contacto__etiqueta">
                                Dirección
                            </span>
                            <span>Calle de la Huerta 24, 28012 Madrid</span>
                        </li>

                        <li>
                            <span className="contacto__etiqueta">
                                Teléfono
                            </span>
                            <a href="tel:+34910123456">+34 910 123 456</a>
                        </li>

                        <li>
                            <span className="contacto__etiqueta">
                                Correo electrónico
                            </span>
                            <a href="mailto:hola@adoptapet.example">
                                hola@adoptapet.example
                            </a>
                        </li>

                        <li>
                            <span className="contacto__etiqueta">Horario</span>
                            <span>
                                Lunes a viernes de 10:00 a 18:00
                                <br />
                                Sábados de 10:00 a 14:00
                            </span>
                        </li>
                    </ul>
                </aside>

            </div>

            {/* Mapa de Google. */}
            <section
                className="contacto__mapa"
                aria-labelledby="contacto-mapa-titulo"
            >
                <h2 id="contacto-mapa-titulo">¿Dónde estamos?</h2>

                <div className="contacto__mapa-contenedor">
                    <iframe
                        title="Ubicación de AdoptaPet en Google Maps"
                        src="https://www.google.com/maps?q=Calle%20de%20la%20Huerta%2024%2C%2028012%20Madrid&output=embed"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </section>

        </main>
    );
}

export default Contacto;
