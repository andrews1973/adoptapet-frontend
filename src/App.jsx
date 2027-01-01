
import { BrowserRouter, Routes, Route, Navigate } from "react-router";

import { AuthProvider } from "./context/AuthContext.jsx";

import AdminRoute from "./components/routes/AdminRoute.jsx";
import PrivateRoute from "./components/routes/PrivateRoute.jsx";
import PublicRoute from "./components/routes/PublicRoute.jsx";

import AdminLayout from "./layouts/AdminLayout.jsx";
import PublicLayout from "./layouts/PublicLayout.jsx";

import DashboardAdmin from "./pages/admin/DashboardAdmin.jsx";
import MascotasAdmin from "./pages/admin/MascotasAdmin.jsx";
import SolicitudesAdmin from "./pages/admin/SolicitudesAdmin.jsx";
import UsuariosAdmin from "./pages/admin/UsuariosAdmin.jsx";

import Catalogo from "./pages/public/Catalogo.jsx";
import Contacto from "./pages/public/Contacto.jsx";
import DetalleMascota from "./pages/public/DetalleMascota.jsx";
import Inicio from "./pages/public/Inicio.jsx";
import MisSolicitudes from "./pages/user/MisSolicitudes.jsx";

import Login from "./pages/auth/Login.jsx";
import Registro from "./pages/auth/Registro.jsx";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Zona pública */}
                    <Route element={<PublicLayout />}>
                        <Route path="/" element={<Inicio />} />
                        <Route path="/mascotas" element={<Catalogo />} />
                        <Route path="/mascotas/:id" element={<DetalleMascota />} />
                        <Route path="/contacto" element={<Contacto />} />

                        {/* Rutas exclusivas para usuarios no autenticados */}
                        <Route element={<PublicRoute />}>
                            <Route path="/registro" element={<Registro />} />
                            <Route path="/login" element={<Login />} />
                        </Route>

                        {/* Rutas para usuarios autenticados */}
                        <Route element={<PrivateRoute />}>
                            <Route
                                path="/mis-solicitudes"
                                element={<MisSolicitudes />}
                            />
                        </Route>
                    </Route>

                    {/* Zona administrativa */}
                    <Route path="/admin" element={<AdminRoute />}>
                        <Route element={<AdminLayout />}>
                            <Route index element={<DashboardAdmin />} />
                            <Route path="mascotas" element={<MascotasAdmin />} />
                            <Route
                                path="mascotas/:id"
                                element={<DetalleMascota modo="admin" />}
                            />
                            <Route path="solicitudes" element={<SolicitudesAdmin />} />
                            <Route path="usuarios" element={<UsuariosAdmin />} />
                        </Route>
                    </Route>

                    {/* Ruta comodín */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;






