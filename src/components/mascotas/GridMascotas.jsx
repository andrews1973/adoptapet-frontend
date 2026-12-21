import MascotaCard from "./MascotaCard";
import "./GridMascotas.scss";

function GridMascotas({ mascotas }) {
    return (
        <div className="grid-mascotas">

            {mascotas.map((mascota) => (
                <MascotaCard
                    key={mascota.id}
                    mascota={mascota}
                />
            ))}

        </div>
    );
}

export default GridMascotas;