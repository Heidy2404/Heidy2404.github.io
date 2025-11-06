import { useEffect, useMemo, useState } from "react";
import { products as catalog } from "../data/products.js";

// 👉 Importa tus imágenes reales (ponlas en /src/assets/)
import ImgInterior from "../assets/Interior.jpg";
import ImgExterior from "../assets/exterior.jpg";
import ImgUniversal from "../assets/publicidad.jpg";

// Mapa de portadas por id del producto (fallback si el data ya trae images[])
const coverById = {
  "int-premium": ImgInterior,
  "ext-duramax": ImgExterior,
  "uni-imprimacion": ImgUniversal,
};

export default function Products() {
  const products = useMemo(() => catalog ?? [], []);
  const [expandedId, setExpandedId] = useState(null);
  const [imgIdx, setImgIdx] = useState(0);

  // Reset carrusel cuando cambia el producto expandido
  useEffect(() => setImgIdx(0), [expandedId]);

  // Helpers
  const isExpanded = (id) => expandedId === id;
  const toggle = (id) => setExpandedId((cur) => (cur === id ? null : id));
  const nextImg = (len) => setImgIdx((i) => (i + 1) % len);
  const prevImg = (len) => setImgIdx((i) => (i - 1 + len) % len);

  return (
    <section className="container mx-auto px-4 py-10">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-[#071C30]">Productos</h2>
        <p className="text-gray-600">
          Explora las líneas y abre el detalle para ver precio y características.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((p) => {
          const images = (p.images?.length ? p.images : [coverById[p.id]]).filter(Boolean);
          const cover = images[0];

          return (
            <article
              key={p.id}
              className="group bg-white border rounded-2xl shadow-sm overflow-hidden transition hover:shadow-md"
            >
              {/* Cover */}
              <div className="relative">
                <img
                  src={cover}
                  alt={p.name}
                  className="h-52 w-full object-cover transition group-hover:scale-[1.01]"
                  loading="lazy"
                />
                {p.price && (
                  <span className="absolute top-3 right-3 bg-white/90 text-[#071C30] text-xs font-semibold px-2 py-1 rounded-md shadow">
                    RD$ {p.price}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="p-4">
                <h3 className="font-semibold text-lg text-[#071C30]">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.short}</p>

                {/* Chips */}
                {!!p.tags?.length && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() => toggle(p.id)}
                    className="flex-1 rounded-md py-2 text-white transition"
                    style={{ background: "#0B2E4E" }}
                  >
                    {isExpanded(p.id) ? "Ocultar detalle" : "Ver detalle"}
                  </button>
                  <button
                    className="rounded-md px-4 py-2 text-[#0B2E4E] border border-[#0B2E4E]/20 hover:bg-[#0B2E4E]/5 transition"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    title="Ir arriba"
                  >
                    ↑
                  </button>
                </div>
              </div>

              {/* Expanded area (inline) */}
              <div
                className={`px-4 pt-0 overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
                  isExpanded(p.id) ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Gallery */}
                  <div className="relative">
                    <img
                      src={images[imgIdx]}
                      alt={`${p.name} ${imgIdx + 1}`}
                      className="w-full h-60 object-cover rounded-lg"
                    />
                    {images.length > 1 && (
                      <div className="absolute inset-0 flex items-center justify-between px-2">
                        <button
                          onClick={() => prevImg(images.length)}
                          className="bg-white/80 hover:bg-white rounded-full w-8 h-8 grid place-items-center shadow"
                          aria-label="Anterior"
                        >
                          ‹
                        </button>
                        <button
                          onClick={() => nextImg(images.length)}
                          className="bg-white/80 hover:bg-white rounded-full w-8 h-8 grid place-items-center shadow"
                          aria-label="Siguiente"
                        >
                          ›
                        </button>
                      </div>
                    )}
                    {/* Dots */}
                    {images.length > 1 && (
                      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
                        {images.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setImgIdx(i)}
                            className={`w-2.5 h-2.5 rounded-full ${
                              i === imgIdx ? "bg-white" : "bg-white/60"
                            }`}
                            aria-label={`Ir a imagen ${i + 1}`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="space-y-3">
                    <p className="text-gray-700">{p.description}</p>

                    {/* Especificaciones opcionales */}
                    {!!p.features?.length && (
                      <ul className="text-sm text-gray-700 list-disc list-inside">
                        {p.features.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    )}

                    {/* Price / CTA */}
                    {p.price ? (
                      <p className="text-lg font-bold">
                        Precio: <span className="text-[#071C30]">RD$ {p.price}</span>
                      </p>
                    ) : null}

                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href="#contacto"
                        className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-white"
                        style={{ background: "#2BA84A" }}
                      >
                        Solicitar cotización
                      </a>
                      <button
                        className="rounded-md px-4 py-2 border text-[#071C30] border-gray-200 hover:bg-gray-50"
                        onClick={() => alert("Se añadió a la lista (demo).")}
                      >
                        Añadir a lista
                      </button>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-100" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
