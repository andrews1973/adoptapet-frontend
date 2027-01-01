import MascotaCard from "./MascotaCard.jsx";
import "./GridMascotas.scss";

// Componente que representa una colección de mascotas mediante tarjetas. (es reutilizable)
// Recibe los datos y las funciones del componente padre y los distribuye entre los componentes hijos MascotaCard (padres MascotasAdmin.jsx, Catalogo.jsx...)
function GridMascotas({
    mascotas,
    modo = "publico", 	// Determina si las tarjetas son públicas o de administración. (cambia el diseño y mostramos otros detalles en modo admin)
    onEditar, // Función para editar una mascota.
    onEliminar, // Función para eliminar (dar de baja) una mascota
    onActivar, // Funcion para volver a dar de alta la mascota dada de baja
}) {
    return (
        // Aplica una clase CSS diferente según el modo de visualización.
        <div className={`grid-mascotas ${modo === "admin" ? "grid-mascotas--admin" : ""}`}>

            {/* Recorremos el array de mascotas y creamos una tarjeta para cada una. */}
            {mascotas.map((mascota) => (
                <MascotaCard
                    key={mascota.id} // Identificador único que React utiliza para cada tarjeta.
                    mascota={mascota}
                    modo={modo}
                    onEditar={onEditar}
                    onEliminar={onEliminar}
                    onActivar={onActivar}
                />
            ))}

        </div>
    );
}

export default GridMascotas;