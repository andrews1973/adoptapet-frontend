
import { BrowserRouter, Routes, Route } from "react-router";

import { AuthProvider } from "./context/AuthContext.jsx";

import AdminRoute from "./components/routes/AdminRoute.jsx";
import PrivateRoute from "./components/routes/PrivateRoute.jsx";
import PublicRoute from "./components/routes/PublicRoute.jsx";

import AdminLayout from "./layouts/AdminLayout.jsx";
import PublicLayout from "./layouts/PublicLayout.jsx";

import DashboardAdmin from "./pages/admin/DashboardAdmin.jsx";
import MascotasAdmin from "./pages/admin/MascotasAdmin.jsx";
import SolicitudesAdmin from "./pages/admin/SolicitudesAdmin.jsx";

import Catalogo from "./pages/public/Catalogo.jsx";
import DetalleMascota from "./pages/public/DetalleMascota.jsx";
import Inicio from "./pages/public/Inicio.jsx";
import MisSolicitudes from "./pages/public/MisSolicitudes.jsx";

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

                        <Route
                            path="/registro"
                            element={
                                <PublicRoute>
                                    <Registro />
                                </PublicRoute>
                            }
                        />

                        <Route
                            path="/login"
                            element={
                                <PublicRoute>
                                    <Login />
                                </PublicRoute>
                            }
                        />

                        <Route
                            path="/mis-solicitudes"
                            element={
                                <PrivateRoute>
                                    <MisSolicitudes />
                                </PrivateRoute>
                            }
                        />
                    </Route>

                    {/* Zona administrativa */}
                    <Route
                        path="/admin"
                        element={
                            <AdminRoute>
                                <AdminLayout />
                            </AdminRoute>
                        }
                    >
                        <Route index element={<DashboardAdmin />} />
                        <Route path="mascotas" element={<MascotasAdmin />} />
                        <Route path="solicitudes" element={<SolicitudesAdmin />} />
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;




