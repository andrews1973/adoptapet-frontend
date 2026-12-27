import MascotaCard from "./MascotaCard.jsx";
import "./GridMascotas.scss";

// Representa una colección de mascotas.
function GridMascotas({
    mascotas,
    modo = "publico", // en funcion de publico o admin mostraremos cosas distintas
    onEditar,
    onEliminar,
    onActivar,
}) {
    return (
        <div className={`grid-mascotas ${modo === "admin" ? "grid-mascotas--admin" : ""}`}>

            {mascotas.map((mascota) => (
                <MascotaCard
                    key={mascota.id}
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