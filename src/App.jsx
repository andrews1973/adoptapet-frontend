import { BrowserRouter, Routes, Route } from "react-router";
import Catalogo from "./pages/Catalogo.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Catálogo público */}
                <Route path="/" element={<Catalogo />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;