
import { useEffect, useRef, useState } from "react";

import {
    getMascotasAdmin,
    actualizarMascota,
    crearMascota,
    eliminarMascota
} from "../../servicios/mascota.service.js";
import { getEspecies } from "../../servicios/especie.service.js";
import obtenerMensajeError from "../../helpers/obtenerMensajeError.js";
import GridMascotas from "../../components/mascotas/GridMascotas.jsx";
import Paginacion from "../../components/common/Paginacion.jsx";
import FormularioMascota from "../../components/mascotas/FormularioMascota.jsx";
import FiltrosMascotas from "../../components/mascotas/FiltrosMascotas.jsx";

import Modal from "../../components/common/Modal.jsx";
import Toast from "../../components/common/Toast.jsx";

import "./MascotasAdmin.scss";
// también coordina las operaciones CRUD (crear, consultar, actualizar y dar de baja/alta),
function MascotasAdmin() {
    // Estados del listado de mascotas.
    const [mascotas, setMascotas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // Estados de los campos de búsqueda.
    const [nombre, setNombre] = useState("");
    const [especieId, setEspecieId] = useState("");
    const [sexo, setSexo] = useState("");
    const [tamano, setTamano] = useState("");
    const [edadMin, setEdadMin] = useState("");
    const [edadMax, setEdadMax] = useState("");
    const [microchip, setMicrochip] = useState("");
    const [estado, setEstado] = useState("");

    // Comprueba que la edad máxima no sea inferior a la mínima.
    const rangoEdadInvalido =
        edadMin !== "" &&
        edadMax !== "" &&
        Number(edadMax) < Number(edadMin);

    // Filtros que se enviarán al backend.
    const [filtrosAplicados, setFiltrosAplicados] = useState({});

    // Estados de la paginación.
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [total, setTotal] = useState(0);

    // Estados de creación y edición de mascotas.
    const [mascotaEditar, setMascotaEditar] = useState(null);
    const [mostrarFormularioCrear, setMostrarFormularioCrear] = useState(false);
    const [especies, setEspecies] = useState([]);
    const [cargandoFormulario, setCargandoFormulario] = useState(false);
    const [errorFormulario, setErrorFormulario] = useState("");

    // Referencia al formulario de edición para desplazar la pantalla.
    const formularioEditarRef = useRef(null);

    // Desplaza la pantalla hasta el formulario cuando se selecciona una mascota.
    useEffect(() => {
        if (mascotaEditar && formularioEditarRef.current) {
            formularioEditarRef.current.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    }, [mascotaEditar]);

    // Permite volver a cargar el listado cuando cambia su valor.
    const [recargar, setRecargar] = useState(0);

    // Estados del modal de confirmación.
    const [modal, setModal] = useState(null);
    const [cargandoModal, setCargandoModal] = useState(false);

    // Estado de las notificaciones.
    const [toast, setToast] = useState(null);

    // Carga las especies para los filtros y el formulario.
    useEffect(() => {
        const cargarEspecies = async () => {
            try {
                const data = await getEspecies();
                setEspecies(data.especies);
            } catch (error) {
                console.error("Error cargando especies:", error);
                setErrorFormulario(
                    obtenerMensajeError(
                        error,
                        "No se han podido cargar las especies."
                    )
                );
            }
        };

        cargarEspecies();
    }, []);

    // Carga las mascotas cuando cambian los filtros, la página o recargar.
    useEffect(() => {
        const cargarMascotas = async () => {
            try {
                setCargando(true);
                setError("");

                const data = await getMascotasAdmin(
                    filtrosAplicados,
                    { pagina, limite: 9 }
                );

                setMascotas(data.mascotas);
                setTotal(data.total);
                setTotalPaginas(data.totalPaginas);

            } catch (error) {
                console.error("Error cargando mascotas:", error);
                setError(
                    obtenerMensajeError(
                        error,
                        "No se han podido cargar las mascotas."
                    )
                );
            } finally {
                setCargando(false);
            }
        };

        cargarMascotas();
    }, [pagina, filtrosAplicados, recargar]);

    // Aplica los filtros cuando el usuario pulsa Buscar.
    const handleBuscar = (e) => {
        e.preventDefault();

        if (rangoEdadInvalido) return;

        // Construye el objeto con los filtros seleccionados.
        const filtros = {};

        if (nombre.trim()) {
            filtros.nombre = nombre.trim();
        }

        if (especieId) {
            filtros.especieId = especieId;
        }

        if (sexo) {
            filtros.sexo = sexo;
        }

        if (tamano) {
            filtros.tamano = tamano;
        }

        if (edadMin !== "") {
            filtros.edadMin = edadMin;
        }

        if (edadMax !== "") {
            filtros.edadMax = edadMax;
        }

        if (microchip !== "") {
            filtros.microchip = microchip;
        }

        if (estado) {
            filtros.estado = estado;
        }

        // Reinicia la página y aplica los nuevos filtros.
        setPagina(1);
        setFiltrosAplicados(filtros);
    };

    // Limpia los campos y recupera todas las mascotas.
    const handleLimpiar = () => {
        setNombre("");
        setEspecieId("");
        setSexo("");
        setTamano("");
        setEdadMin("");
        setEdadMax("");
        setMicrochip("");
        setEstado("");

        setPagina(1);
        setFiltrosAplicados({});
    };

    // Muestra el formulario para crear una mascota.
    const handleMostrarCrear = () => {
        setMascotaEditar(null);
        setMostrarFormularioCrear(true);
        setErrorFormulario("");
    };

    // Selecciona una mascota y muestra su formulario de edición.
    const handleEditar = (mascota) => {
        setMostrarFormularioCrear(false);
        setMascotaEditar(mascota);
        setErrorFormulario("");
    };

    // Cancela la creación y oculta el formulario.
    const handleCancelarCrear = () => {
        setMostrarFormularioCrear(false);
        setErrorFormulario("");
    };

    // Cancela la edición y oculta el formulario.
    const handleCancelarEdicion = () => {
        setMascotaEditar(null);
        setErrorFormulario("");
    };

    // Crea una nueva mascota.
    const handleCrear = async (datosMascota) => {
        try {
            setCargandoFormulario(true);
            setErrorFormulario("");

            await crearMascota(datosMascota);

            setToast({
                mensaje: "La mascota se ha registrado correctamente.",
                tipo: "exito"
            });

            setMostrarFormularioCrear(false);

            // Restablece los filtros después de crear.
            handleLimpiar();

            setRecargar((valor) => valor + 1);

        } catch (error) {
            console.error("Error creando mascota:", error);
            setErrorFormulario(
                obtenerMensajeError(
                    error,
                    "No se ha podido crear la mascota."
                )
            );
        } finally {
            setCargandoFormulario(false);
        }
    };

    // Actualiza los datos de una mascota.
    const handleActualizar = async (datosMascota) => {
        try {
            setCargandoFormulario(true);
            setErrorFormulario("");

            await actualizarMascota(mascotaEditar.id, datosMascota);

            setToast({
                mensaje: "Los datos de la mascota se han actualizado correctamente.",
                tipo: "exito"
            });

            setMascotaEditar(null);
            setRecargar((valor) => valor + 1);

        } catch (error) {
            console.error("Error actualizando mascota:", error);
            setErrorFormulario(
                obtenerMensajeError(
                    error,
                    "No se han podido guardar los cambios."
                )
            );
        } finally {
            setCargandoFormulario(false);
        }
    };

    // Abre el modal para dar de baja una mascota.
    const handleEliminar = (mascota) => {
        setModal({ mascota, accion: "baja" });
    };

    // Abre el modal para dar de alta una mascota.
    const handleActivar = (mascota) => {
        setModal({ mascota, accion: "alta" });
    };

    // Ejecuta la acción confirmada en el modal.
    const handleConfirmarModal = async () => {
        if (!modal) return;

        const { mascota, accion } = modal;

        try {
            setCargandoModal(true);
            setError("");

            if (accion === "baja") {
                await eliminarMascota(mascota.id);
            } else {
                await actualizarMascota(mascota.id, {
                    estado: "disponible"
                });
            }

            setToast({
                mensaje: accion === "baja"
                    ? "La mascota se ha dado de baja correctamente."
                    : "La mascota se ha dado de alta correctamente.",
                tipo: "exito"
            });

            setModal(null);
            setRecargar((valor) => valor + 1);

        } catch (error) {
            console.error("Error realizando la acción:", error);

            setToast({
                mensaje: obtenerMensajeError(
                    error,
                    accion === "baja"
                        ? "No se ha podido dar de baja la mascota."
                        : "No se ha podido dar de alta la mascota."
                ),
                tipo: "error"
            });
        } finally {
            setCargandoModal(false);
        }
    };

    return (
        <section className="admin-mascotas">

            {/* Encabezado de la página. */}
            <header className="admin-mascotas__cabecera">
                <div>
                    <h1>Gestión de mascotas</h1>
                    <p>
                        Desde aquí podrás gestionar las mascotas de la protectora.
                    </p>
                </div>

                {!mostrarFormularioCrear && !mascotaEditar && (
                    <button
                        type="button"
                        className="admin-mascotas__boton-nueva"
                        onClick={handleMostrarCrear}
                    >
                        + Nueva mascota
                    </button>
                )}
            </header>

            {/* Formulario de creación. */}
            {mostrarFormularioCrear && (
                <div className="admin-mascotas__formulario">
                    <h3>Nueva mascota</h3>

                    <FormularioMascota
                        especies={especies}
                        onSubmit={handleCrear}
                        cargando={cargandoFormulario}
                        error={errorFormulario}
                    />

                    <button
                        type="button"
                        className="admin-mascotas__boton-secundario"
                        onClick={handleCancelarCrear}
                        disabled={cargandoFormulario}
                    >
                        Cancelar
                    </button>
                </div>
            )}

            {/* Formulario de edición. */}
            {mascotaEditar && (
                <div
                    className="admin-mascotas__formulario"
                    ref={formularioEditarRef}
                >
                    <h3>Editar mascota: {mascotaEditar.nombre}</h3>

                    <FormularioMascota
                        key={mascotaEditar.id}
                        mascota={mascotaEditar}
                        especies={especies}
                        onSubmit={handleActualizar}
                        cargando={cargandoFormulario}
                        error={errorFormulario}
                    />

                    <button
                        type="button"
                        className="admin-mascotas__boton-secundario"
                        onClick={handleCancelarEdicion}
                        disabled={cargandoFormulario}
                    >
                        Cancelar edición
                    </button>
                </div>
            )}

            {/* Buscador y filtros de administración. */}
            <section className="admin-mascotas__filtros">
                <h3>Buscar y filtrar mascotas</h3>

                <form onSubmit={handleBuscar}>
                    <FiltrosMascotas
                        modo="admin"
                        especies={especies}
                        nombre={nombre}
                        setNombre={setNombre}
                        especieId={especieId}
                        setEspecieId={setEspecieId}
                        sexo={sexo}
                        setSexo={setSexo}
                        tamano={tamano}
                        setTamano={setTamano}
                        edadMin={edadMin}
                        setEdadMin={setEdadMin}
                        edadMax={edadMax}
                        setEdadMax={setEdadMax}
                        microchip={microchip}
                        setMicrochip={setMicrochip}
                        estado={estado}
                        setEstado={setEstado}
                    />

                    {rangoEdadInvalido && (
                        <p className="admin-mascotas__error" role="alert">
                            La edad máxima no puede ser inferior a la edad mínima.
                        </p>
                    )}

                    <div className="admin-mascotas__botones-filtro">
                        <button
                            type="submit"
                            className="admin-mascotas__boton-buscar"
                            disabled={rangoEdadInvalido}
                        >
                            Buscar
                        </button>

                        <button
                            type="button"
                            className="admin-mascotas__boton-secundario"
                            onClick={handleLimpiar}
                        >
                            Limpiar filtros
                        </button>
                    </div>
                </form>
            </section>

            {/* Resumen del total de mascotas. */}
            <div className="admin-mascotas__resumen">
                <span>Total de mascotas</span>
                <strong>{total}</strong>
            </div>

            {/* Muestra los posibles errores del listado. */}
            {error && (
                <p className="admin-mascotas__error" role="alert">{error}</p>
            )}

            {/* Resultados del listado. reutilizamos GridMascotas y le pasamos más propiedades porque necesitamos acciones administrativas*/}
            {cargando ? (
                <p className="admin-mascotas__mensaje">
                    Cargando mascotas...
                </p>
            ) : error ? null : mascotas.length === 0 ? (
                <p className="admin-mascotas__mensaje">
                    No hay mascotas que coincidan con la búsqueda.
                </p>
            ) : (
                <GridMascotas
                    mascotas={mascotas}
                    modo="admin"
                    onEditar={handleEditar}
                    onEliminar={handleEliminar}
                    onActivar={handleActivar}
                />
            )}

            {/* Paginación del listado. */}
            {!cargando && !error && totalPaginas > 1 && (
                <Paginacion
                    pagina={pagina}
                    totalPaginas={totalPaginas}
                    setPagina={setPagina}
                    ariaLabel="Paginación de mascotas"
                />
            )}

            {/* Modal para confirmar las acciones de alta y baja. */}
            {modal && (
                <Modal
                    titulo={
                        modal.accion === "baja"
                            ? "Dar de baja mascota"
                            : "Dar de alta mascota"
                    }
                    mensaje={
                        modal.accion === "baja"
                            ? `¿Quieres dar de baja a ${modal.mascota.nombre}? La mascota dejará de aparecer en el catálogo público, pero sus datos se conservarán en la base de datos.`
                            : `¿Quieres dar de alta a ${modal.mascota.nombre}? La mascota volverá a aparecer en el catálogo público.`
                    }
                    onConfirmar={handleConfirmarModal}
                    onCancelar={() => setModal(null)}
                    cargando={cargandoModal}
                />
            )}

            {/* Notificación de éxito o error. */}
            {toast && (
                <Toast
                    mensaje={toast.mensaje}
                    tipo={toast.tipo}
                    onCerrar={() => setToast(null)}
                />
            )}

        </section>
    );
}

export default MascotasAdmin;
