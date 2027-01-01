import FormularioContacto from "../../components/contacto/FormularioContacto.jsx";

import "./Contacto.scss";

function Contacto() {
    return (
        <>
            <section className="contacto">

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

                        <FormularioContacto />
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
                                    <br /> Sábados de 10:00 a 14:00
                                </span>
                            </li>
                        </ul>
                    </aside>

                </div>
            </section>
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
        </>
    );
}

export default Contacto;
