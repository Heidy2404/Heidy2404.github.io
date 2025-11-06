import { useState } from "react";
import { motion } from "framer-motion";

// ✅ importa cada imagen como módulo
import ImgEquipo from "../assets/Equipo.jpg";
import ImgCarga from "../assets/carga-pintura.jpg";
import ImgCamion from "../assets/camion.jpg";
import ImgMontacargas from "../assets/montacargas.jpg";
import ImgAlmacen from "../assets/almacen.jpg";

const images = [ImgEquipo, ImgCarga, ImgCamion, ImgMontacargas, ImgAlmacen];

export default function About() {
  const [selected, setSelected] = useState(null);

  return (
        <section className="container mx-auto px-4 py-12 space-y-12">
            {/* Quiénes somos */}
            <div className="grid lg:grid-cols-2 gap-8 items-center">
                <motion.img
                    src={images[0]}
                    alt="Equipo Tre Árbol"
                    className="rounded-xl shadow-lg"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                />
                <div>
                    <h2 className="text-3xl font-bold mb-4" style={{ color: "#0B2E4E" }}>
                        Quiénes somos
                    </h2>
                    <p className="text-gray-600 mb-4">
                        Somos una fábrica comprometida con la calidad y la innovación en el
                        sector de pinturas. Nuestro equipo multidisciplinario trabaja con
                        pasión para ofrecer soluciones duraderas, sostenibles y accesibles
                        para todos los hogares y proyectos.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="p-6 rounded-lg shadow bg-[#0B2E4E] text-white">
                            <h3 className="font-semibold text-lg mb-2">Misión</h3>
                            <p>
                                Proveer pinturas de alta calidad que mejoren los espacios de
                                nuestros clientes con un compromiso ambiental y social.
                            </p>
                        </div>
                        <div className="p-6 rounded-lg shadow bg-[#2BA84A] text-white">
                            <h3 className="font-semibold text-lg mb-2">Visión</h3>
                            <p>
                                Ser la empresa líder en innovación y sostenibilidad en el
                                mercado de pinturas de la región.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Galería */}
            <div>
                <h3 className="text-2xl font-bold mb-6" style={{ color: "#0B2E4E" }}>
                Nuestro trabajo en acción
                </h3>
                <div className="grid sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {images.slice(1).map((src, i) => (
                        <motion.img
                            key={i}
                            src={src}
                            alt={`Galería ${i}`}
                            className="rounded-xl shadow-lg cursor-pointer hover:opacity-90"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => setSelected(src)}
                        />
                    ))}
                </div>
            </div>

            {/* Modal para ver imagen grande */}
            {selected && (
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
                    onClick={() => setSelected(null)}
                >
                    <img
                        src={selected}
                        alt="Vista ampliada"
                        className="max-h-[90%] max-w-[90%] rounded-xl shadow-2xl"
                    />
                </div>
            )}
        </section>
   );
}
