
import { useEffect, useState } from "react";
import useForm from "../../hooks/useForm.js";
import "./FormularioMascota.scss";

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

function FormularioMascota({
    mascota = null,
    especies = [],
    onSubmit,
    cargando = false,
    error = null,
}) {
    const { valores, handleChange, setForm } = useForm(formularioInicial);

    const [imagen, setImagen] = useState(null);
    const [vistaPrevia, setVistaPrevia] = useState(null);

    // Si recibimos una mascota, cargamos sus datos para editarla.
    // Si no, dejamos el formulario vacío.
    useEffect(() => {
        if (mascota) {
            setForm({
                nombre: mascota.nombre ?? "",
                especieId: String(mascota.especieId ?? ""),
                raza: mascota.raza ?? "",
                sexo: mascota.sexo ?? "",
                tamano: mascota.tamano ?? "",
                fechaNacimiento: mascota.fechaNacimiento
                    ? mascota.fechaNacimiento.split("T")[0]
                    : "",
                descripcion: mascota.descripcion ?? "",
                microchip: mascota.microchip ?? "",
            });

            setVistaPrevia(mascota.imagenUrl ?? null);
        } else {
            setForm(formularioInicial);
            setVistaPrevia(null);
        }

        setImagen(null);
    }, [mascota]);

    // Creamos una vista previa de la imagen seleccionada.
    useEffect(() => {
        if (!imagen) return;

        const url = URL.createObjectURL(imagen);
        setVistaPrevia(url);

        return () => URL.revokeObjectURL(url);
    }, [imagen]);

    // Envía los datos del formulario al componente padre.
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

    // Guarda la imagen seleccionada.
    const handleImagenChange = (e) => {
        const archivo = e.target.files[0];

        if (archivo) {
            setImagen(archivo);
        }
    };

    return (
        <form className="formulario-mascota" onSubmit={handleSubmit}>
            <div className="formulario-mascota__campo">
                <label htmlFor="nombre">Nombre</label>
                <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={valores.nombre}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="formulario-mascota__campo">
                <label htmlFor="especieId">Especie</label>
                <select
                    id="especieId"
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

            <div className="formulario-mascota__campo">
                <label htmlFor="raza">Raza</label>
                <input
                    type="text"
                    id="raza"
                    name="raza"
                    value={valores.raza}
                    onChange={handleChange}
                />
            </div>

            <div className="formulario-mascota__campo">
                <label htmlFor="sexo">Sexo</label>
                <select
                    id="sexo"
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

            <div className="formulario-mascota__campo">
                <label htmlFor="tamano">Tamaño</label>
                <select
                    id="tamano"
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

            <div className="formulario-mascota__campo">
                <label htmlFor="fechaNacimiento">Fecha de nacimiento</label>
                <input
                    type="date"
                    id="fechaNacimiento"
                    name="fechaNacimiento"
                    value={valores.fechaNacimiento}
                    onChange={handleChange}
                />
            </div>

            <div className="formulario-mascota__campo">
                <label htmlFor="descripcion">Descripción</label>
                <textarea
                    id="descripcion"
                    name="descripcion"
                    value={valores.descripcion}
                    onChange={handleChange}
                    rows="5"
                />
            </div>

            <div className="formulario-mascota__campo">
                <label htmlFor="microchip">Microchip</label>
                <input
                    type="text"
                    id="microchip"
                    name="microchip"
                    value={valores.microchip}
                    onChange={handleChange}
                />
            </div>

            {/* Imagen de la mascota. */}
            <div className="formulario-mascota__campo">
                <label htmlFor="imagen">Imagen de la mascota</label>
                <input
                    type="file"
                    id="imagen"
                    name="imagen"
                    accept="image/*"
                    onChange={handleImagenChange}
                />

                {vistaPrevia && (
                    <div className="formulario-mascota__vista-previa">
                        <img
                            src={vistaPrevia}
                            alt="Vista previa de la mascota"
                        />
                    </div>
                )}
            </div>

            {error && (
                <p className="formulario-mascota__error">{error}</p>
            )}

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