import "./FormularioContacto.scss";

// Asuntos disponibles en el formulario.
const ASUNTOS = [
    "Consulta general",
    "Sobre una mascota",
    "Proceso de adopción",
    "Voluntariado",
    "Otros"
];

// Formulario de contacto de muestra con validación nativa del navegador.
function FormularioContacto() {
    // Evita que el formulario recargue la página mientras no está conectado al backend.
    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <form className="formulario-contacto" onSubmit={handleSubmit}>

            {/* Nombre. */}
            <div className="formulario-contacto__campo">
                <label htmlFor="contacto-nombre">
                    Nombre <span aria-hidden="true">*</span>
                </label>

                <input
                    type="text"
                    id="contacto-nombre"
                    name="nombre"
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    required
                />
            </div>

            {/* Email. */}
            <div className="formulario-contacto__campo">
                <label htmlFor="contacto-email">
                    Correo electrónico{" "}
                    <span aria-hidden="true">*</span>
                </label>

                <input
                    type="email"
                    id="contacto-email"
                    name="email"
                    maxLength={150}
                    autoComplete="email"
                    required
                />
            </div>

            {/* Teléfono. */}
            <div className="formulario-contacto__campo">
                <label htmlFor="contacto-telefono">
                    Teléfono (opcional)
                </label>

                <input
                    type="tel"
                    id="contacto-telefono"
                    name="telefono"
                    pattern="[0-9+\s()-]{6,20}"
                    maxLength={20}
                    autoComplete="tel"
                />
            </div>

            {/* Asunto. */}
            <div className="formulario-contacto__campo">
                <label htmlFor="contacto-asunto">
                    Asunto <span aria-hidden="true">*</span>
                </label>

                <select
                    id="contacto-asunto"
                    name="asunto"
                    defaultValue=""
                    required
                >
                    <option value="">Selecciona un asunto</option>

                    {ASUNTOS.map((asunto) => (
                        <option key={asunto} value={asunto}>
                            {asunto}
                        </option>
                    ))}
                </select>
            </div>

            {/* Mensaje. */}
            <div className="formulario-contacto__campo">
                <label htmlFor="contacto-mensaje">
                    Mensaje <span aria-hidden="true">*</span>
                </label>

                <textarea
                    id="contacto-mensaje"
                    name="mensaje"
                    rows="5"
                    minLength={10}
                    maxLength={1000}
                    placeholder="Escribe aquí tu mensaje..."
                    required
                />
            </div>

            {/* Política de privacidad. */}
            <div className="formulario-contacto__privacidad">
                <input
                    type="checkbox"
                    id="contacto-privacidad"
                    name="privacidad"
                    required
                />

                <label htmlFor="contacto-privacidad">
                    Acepto la política de privacidad y el
                    tratamiento de mis datos para responder a este
                    mensaje. <span aria-hidden="true">*</span>
                </label>
            </div>

            <button type="submit">Enviar mensaje</button>

        </form>
    );
}

export default FormularioContacto;
