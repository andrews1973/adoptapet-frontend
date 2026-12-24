
import { BrowserRouter, Routes, Route } from "react-router";

import PublicLayout from "./layouts/PublicLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";

import Catalogo from "./pages/public/Catalogo.jsx";
import DetalleMascota from "./pages/public/DetalleMascota.jsx";

import DashboardAdmin from "./pages/admin/DashboardAdmin.jsx";
import MascotasAdmin from "./pages/admin/MascotasAdmin.jsx";

import Registro from "./pages/auth/Registro.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Zona pública */}
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Catalogo />} />
                    <Route path="/mascotas/:id" element={<DetalleMascota />} />
                </Route>

                {/* Zona de autenticación */}
                <Route path="/registro" element={<Registro />} />

                {/* Zona administrativa */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<DashboardAdmin />} />
                    <Route path="mascotas" element={<MascotasAdmin />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;

