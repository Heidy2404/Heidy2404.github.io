import { useMemo, useState } from "react";
import { colorCatalog } from "../data/colors.js";

export default function Colors() {
  const families = useMemo(
        () => ["Todas", ...new Set(colorCatalog.map((c) => c.family))],
        []
    );
  const [family, setFamily] = useState("Todas");
  const filtered = colorCatalog.filter(
     (c) => family === "Todas" || c.family === family
    );

  const copyHex = async (hex) => {
        try {
        await navigator.clipboard.writeText(hex);
        alert(`Copiado ${hex}`);
        } catch {}
    };

  return (
        <section className="container mx-auto px-4 py-10">
            <h2 className="text-2xl font-bold" style={{ color: "#071C30" }}>
                Catálogo de colores
            </h2>
            <div className="mt-4 flex items-center gap-3">
                <label className="text-sm">Familia:</label>
                <select
                    value={family}
                    onChange={(e) => setFamily(e.target.value)}
                    className="border rounded-md px-3 py-2"
                 >
                    {families.map((f) => (
                        <option key={f} value={f}>
                        {f}
                        </option>
                    ))}
                </select>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-6">
                {filtered.map(({ name, hex }) => (
                    <button
                        key={name}
                        onClick={() => copyHex(hex)}
                        className="group border rounded-xl overflow-hidden bg-white shadow"
                    >
                        <div className="h-24 w-full" style={{ backgroundColor: hex }} />
                        <div className="p-3 text-left">
                            <p className="font-medium text-sm">{name}</p>
                            <p className="text-xs text-gray-500">{hex}</p>
                            <p className="text-[10px] text-gray-400 mt-1 opacity-0 group-hover:opacity-100">
                                Click para copiar
                            </p>
                        </div>
                    </button>
                ))}
            </div>
            <p className="text-xs text-gray-500 mt-4">
                * Los tonos pueden variar según pantalla e iluminación.
            </p>
        </section>
    );
}
