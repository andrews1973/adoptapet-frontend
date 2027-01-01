import SolicitudCard from "./SolicitudCard.jsx";
import "./GridSolicitudes.scss";

// Componente que representa una colección de solicitudes mediante tarjetas.
// Recibe los datos y las funciones del componente padre y los distribuye entre las tarjetas.
function GridSolicitudes({
    solicitudes,
    onSolicitarCambioEstado, // Función para solicitar la confirmación de un cambio de estado.
}) {
    return (
        <div className="grid-solicitudes">

            {/* Recorremos el array de solicitudes y creamos una tarjeta para cada una. */}
            {solicitudes.map((solicitud) => (
                <SolicitudCard
                    key={solicitud.id} // Identificador único que React utiliza para cada tarjeta.
                    solicitud={solicitud}
                    onSolicitarCambioEstado={onSolicitarCambioEstado}
                />
            ))}

        </div>
    );
}

export default GridSolicitudes;
