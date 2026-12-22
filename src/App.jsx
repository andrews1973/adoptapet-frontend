import { BrowserRouter, Routes, Route } from "react-router";
import Catalogo from "./pages/Catalogo.jsx";
import DetalleMascota from "./pages/DetalleMascota.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Catálogo de mascotas */}
                <Route path="/" element={<Catalogo />} />

                {/* Ficha individual de una mascota */}
                <Route path="/mascotas/:id" element={<DetalleMascota />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;