import { useEffect, useRef, useState } from "react";
import useForm from "../../hooks/useForm.js";
import "./FormularioMascota.scss";
// formulario reutilizable para crear y editar mascotas
// Valores iniciales del formulario.
const formularioInicial = {
    nombre: "",
    especieId: "",
    raza: "",
    sexo: "",
    tamano: "",
    fechaNacimiento: "",
    descripcion: "",
    microchip: "",
};

// Prepara los valores del formulario según sea una mascota nueva o existente.
const obtenerValoresIniciales = (mascota) => {
    // Si no recibimos una mascota, utilizamos los campos vacíos.
    if (!mascota) {
        return formularioInicial;
    }

    // Si estamos editando una mascota, cargamos los datos de la mascota.
    return {
        nombre: mascota.nombre ?? "",
        especieId: String(mascota.especieId ?? ""),
        raza: mascota.raza ?? "",
        sexo: mascota.sexo ?? "",
        tamano: mascota.tamano ?? "",
        // El input date necesita el formato YYYY-MM-DD.
        fechaNacimiento: mascota.fechaNacimiento
            ? mascota.fechaNacimiento.split("T")[0]
            : "",
        descripcion: mascota.descripcion ?? "",
        microchip: mascota.microchip ?? "",
    };
};

function FormularioMascota({
    mascota = null,
    especies = [],
    onSubmit,
    cargando = false,
    error = "",
}) {
    // Gestiona los valores y los cambios de los campos del formulario.
    const { valores, handleChange } = useForm(obtenerValoresIniciales(mascota));

    // Guarda el archivo seleccionado y la URL para mostrar su vista previa.
    const [imagen, setImagen] = useState(null);
    const [vistaPrevia, setVistaPrevia] = useState(mascota?.imagenUrl ?? null);

    // Esta referencia guarda la URL temporal que creamos para mostrar la imagen cuando estamos editando una mascota y queremos subir una imagen
    // useRef es un Hook de React que permite guardar una referencia a un valor 
    // y conservarla entre renderizados sin provocar un nuevo renderizado cuando cambia
    // necesitamos conservar esa URL para poder recuperarla posteriormente, pero no necesitamos que React vuelva a renderizar el componente cuando la guardamos.
    // se accede al valor guardado mediante .current (urlVistaPreviaRef.current)
    const urlVistaPreviaRef = useRef(null);

    // Libera la URL temporal cuando el componente se desmonta.
    // URL.createObjectURL() y URL.revokeObjectURL() son funcionalidades propias del navegador no se importan ni son de REACT
    useEffect(() => {
        return () => {
            if (urlVistaPreviaRef.current) {
                URL.revokeObjectURL(urlVistaPreviaRef.current);
            }
        };
    }, []);

    // Prepara los datos y los envía al componente padre.
    const handleSubmit = (e) => {
        e.preventDefault();

        const datosMascota = {
            ...valores,
            especieId: Number(valores.especieId),
            raza: valores.raza.trim() || null,
            fechaNacimiento: valores.fechaNacimiento || null,
            microchip: valores.microchip.trim() || null,
            imagen,
        };

        onSubmit(datosMascota);
    };

    // Guarda la imagen seleccionada y genera una vista previa.
    const handleImagenChange = (e) => {
        const archivo = e.target.files[0];

        // Si no se selecciona ningún archivo, no hacemos nada.
        if (!archivo) return;

        // Libera la URL anterior si el usuario selecciona otra imagen.
        
        if (urlVistaPreviaRef.current) {
            URL.revokeObjectURL(urlVistaPreviaRef.current); 
        }

        // Crea una URL temporal para mostrar la imagen local.
        const url = URL.createObjectURL(archivo);
        urlVistaPreviaRef.current = url; // Guardamos la URL temporal.

        setImagen(archivo);
        setVistaPrevia(url);
    };

    return (
        <form className="formulario-mascota" onSubmit={handleSubmit}>

            {/* Campo para introducir el nombre */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-nombre">Nombre</label>
                <input
                    type="text"
                    id="mascota-nombre"
                    name="nombre"
                    value={valores.nombre}
                    onChange={handleChange}
                    required
                />
            </div>

            {/* Selector de especie con opciones dinámicas */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-especieId">Especie</label>
                <select
                    id="mascota-especieId"
                    name="especieId"
                    value={valores.especieId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Selecciona una especie</option>
                    {especies.map((especie) => (
                        <option key={especie.id} value={especie.id}>
                            {especie.nombre}
                        </option>
                    ))}
                </select>
            </div>

            {/* Campo para introducir la raza */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-raza">Raza</label>
                <input
                    type="text"
                    id="mascota-raza"
                    name="raza"
                    value={valores.raza}
                    onChange={handleChange}
                />
            </div>

            {/* Selector de sexo */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-sexo">Sexo</label>
                <select
                    id="mascota-sexo"
                    name="sexo"
                    value={valores.sexo}
                    onChange={handleChange}
                    required
                >
                    <option value="">Selecciona el sexo</option>
                    <option value="macho">Macho</option>
                    <option value="hembra">Hembra</option>
                </select>
            </div>

            {/* Selector de tamaño */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-tamano">Tamaño</label>
                <select
                    id="mascota-tamano"
                    name="tamano"
                    value={valores.tamano}
                    onChange={handleChange}
                    required
                >
                    <option value="">Selecciona el tamaño</option>
                    <option value="pequeno">Pequeño</option>
                    <option value="mediano">Mediano</option>
                    <option value="grande">Grande</option>
                </select>
            </div>

            {/* Campo para introducir la fecha de nacimiento */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-fechaNacimiento">
                    Fecha de nacimiento
                </label>
                <input
                    type="date"
                    id="mascota-fechaNacimiento"
                    name="fechaNacimiento"
                    value={valores.fechaNacimiento}
                    onChange={handleChange}
                />
            </div>

            {/* Campo para describir la mascota */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-descripcion">Descripción</label>
                <textarea
                    id="mascota-descripcion"
                    name="descripcion"
                    value={valores.descripcion}
                    onChange={handleChange}
                    rows="5"
                />
            </div>

            {/* Campo para introducir el número de microchip */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-microchip">Microchip</label>
                <input
                    type="text"
                    id="mascota-microchip"
                    name="microchip"
                    value={valores.microchip}
                    onChange={handleChange}
                />
            </div>

            {/* Selección y vista previa de la imagen */}
            <div className="formulario-mascota__campo">
                <label htmlFor="mascota-imagen">Imagen de la mascota</label>
                <input
                    type="file"
                    id="mascota-imagen"
                    name="imagen"
                    accept="image/*"
                    onChange={handleImagenChange}
                />

                {/* Solo muestra la imagen cuando existe una vista previa */}
                {vistaPrevia && (
                    <div className="formulario-mascota__vista-previa">
                        <img
                            src={vistaPrevia}
                            alt="Vista previa de la mascota"
                        />
                    </div>
                )}
            </div>

            {/* Muestra el error recibido desde el componente padre */}
            {error && (
                <p className="formulario-mascota__error" role="alert">
                    {error}
                </p>
            )}

            {/* Deshabilita el botón mientras se guardan los datos */}
            <button type="submit" disabled={cargando}>
                {cargando
                    ? "Guardando..."
                    : mascota
                        ? "Guardar cambios"
                        : "Crear mascota"}
            </button>
        </form>
    );
}

export default FormularioMascota;

/*
- imagen: almacena el archivo seleccionado (File).
- vistaPrevia: almacena la dirección que utilizamos para mostrar la imagen.
- URL.createObjectURL(): permite visualizar una imagen local antes de subirla.
- URL.revokeObjectURL(): libera el recurso temporal cuando cambiamos de imagen.
*/
