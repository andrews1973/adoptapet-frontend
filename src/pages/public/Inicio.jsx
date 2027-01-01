
import { Link } from "react-router";
import "./Inicio.scss";

function Inicio() {
    return (
        <div className="inicio">

            {/* Presentación principal. */}
            <section className="inicio__hero">
                <div className="inicio__hero-contenido">
                    <span className="inicio__etiqueta">
                        Adopta con el corazón
                    </span>

                    <h1>
                        Hay alguien esperándote.
                    </h1>

                    <p>
                        Encuentra a tu nuevo mejor amigo.
                        Cada mascota merece una familia y quizá tú
                        seas la suya.
                    </p>

                    <Link to="/mascotas" className="inicio__boton">
                        Descubrir mascotas
                    </Link>
                </div>
            </section>

            {/* Cómo funciona la adopción. */}
            <section className="inicio__proceso">
                <div className="inicio__seccion-titulo">
                    <span>EL CAMINO HACIA UNA NUEVA AMISTAD</span>
                    <h2>Adoptar es muy sencillo</h2>
                    <p>
                        Te acompañamos durante todo el proceso para
                        encontrar a tu compañero ideal.
                    </p>
                </div>

                <div className="inicio__pasos">
                    <article className="inicio__paso">
                        <span className="inicio__paso-numero">01</span>
                        <h3>Encuentra</h3>
                        <p>
                            Descubre las mascotas que buscan un hogar
                            y encuentra aquella con la que conectes.
                        </p>
                    </article>

                    <article className="inicio__paso">
                        <span className="inicio__paso-numero">02</span>
                        <h3>Solicita</h3>
                        <p>
                            Envía tu solicitud de adopción y cuéntanos
                            por qué quieres darle un hogar.
                        </p>
                    </article>

                    <article className="inicio__paso">
                        <span className="inicio__paso-numero">03</span>
                        <h3>Adopta</h3>
                        <p>
                            Cuando tu solicitud sea aceptada,
                            comenzará una nueva historia juntos.
                        </p>
                    </article>
                </div>
            </section>

            {/* Invitación a conocer las mascotas. */}
            <section className="inicio__invitacion">

                {/* Vídeo de fondo. */}
                <video
                    className="inicio__invitacion-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-hidden="true"
                >
                    <source src="https://res.cloudinary.com/rntlqzwx/video/upload/v1798484656/adoptapet.mp4" />
                </video>

                {/* Capa oscura para mejorar la lectura. */}
                <div className="inicio__invitacion-overlay"></div>

                {/* Contenido de la sección. */}
                <div className="inicio__invitacion-contenido">
                    <h2>Su nueva vida puede empezar contigo.</h2>

                    <h3>
                        Hay una amistad esperando a que la descubras.
                        ¿Te animas a conocerla?
                    </h3>

                    <Link className="inicio__boton" to="/mascotas">
                        Ver todas las mascotas
                    </Link>
                </div>

            </section>
        </div>
    );
}

export default Inicio;
