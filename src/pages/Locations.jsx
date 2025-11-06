export default function Locations() {
  const stores = [
    {
      name: "Fábrica TRE ÁRBOL",
      addr: "Calle Principal 123, Santo Domingo",
      hours: "L-V 8:00-18:00",
    },
    {
      name: "Punto de venta – Zona Norte",
      addr: "Av. Ejemplo 456, Santiago",
      hours: "L-S 9:00-17:00",
    },
  ];

  return (
        <section className="container mx-auto px-4 py-10">
            <h2 className="text-2xl font-bold" style={{ color: "#071C30" }}>
                Ubicación y puntos de venta
            </h2>
            <div className="grid lg:grid-cols-3 gap-6 mt-6">
                <div className="lg:col-span-2 h-80 rounded-xl bg-gray-200 flex items-center justify-center border">
                 <span className="text-gray-600">[Mapa aquí]</span>
                </div>
                <aside className="space-y-3">
                    {stores.map((s, i) => (
                        <div key={i} className="bg-white border rounded-xl p-4 shadow">
                            <p className="font-semibold">{s.name}</p>
                            <p className="text-sm text-gray-600">{s.addr}</p>
                            <p className="text-xs text-gray-500">{s.hours}</p>
                            <a
                                className="text-sm"
                                style={{ color: "#0B2E4E" }}
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                s.addr
                                )}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Cómo llegar
                            </a>
                        </div>
                    ))}
                </aside>
            </div>
        </section>
    );
}
