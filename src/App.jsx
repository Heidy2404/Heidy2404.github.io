import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Colors from "./pages/Colors.jsx";
import TechInfo from "./pages/TechInfo.jsx";
import Contact from "./pages/Contact.jsx";
import Locations from "./pages/Locations.jsx";
import About from "./pages/About.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Products />} />
          <Route path="/catalogo" element={<Colors />} />
          <Route path="/info" element={<TechInfo />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/ubicacion" element={<Locations />} />
          <Route path="/nosotros" element={<About />} />
        </Routes>
      </main>
      <footer className="bg-[#071C30] text-white py-6 text-center">
        <p className="text-sm opacity-80">
          © {new Date().getFullYear()} TRE ÁRBOL. Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}
