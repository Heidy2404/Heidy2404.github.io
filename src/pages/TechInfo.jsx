export default function TechInfo() {
  const docs = [
    { id: 1, name: "Interior Premium – Ficha Técnica (PDF)", href: "#" },
    { id: 2, name: "Exterior DuraMax – Ficha Técnica (PDF)", href: "#" },
  ];
  const benefits = [
    {
      title: "Lavabilidad",
      desc: "Resiste el lavado frecuente sin perder color.",
    },
    {
      title: "Adherencia",
      desc: "Se fija en distintas superficies con mínima preparación.",
    },
    { title: "Rendimiento", desc: "Cubre más con menos manos." },
  ];

  return (
        <section className="container mx-auto px-4 py-10">
            <h2 className="text-2xl font-bold" style={{ color: "#071C30" }}>
                Más información
            </h2>
            <div className="grid lg:grid-cols-2 gap-8 mt-6">
                <div className="bg-white border rounded-xl p-6 shadow">
                        
                    <h3 className="font-semibold mb-3" style={{ color: "#071C30" }}>
                        Fichas técnicas
                    </h3>
                    <ul className="list-disc ml-5 space-y-2">
                        {docs.map((d) => (
                            <li key={d.id}>
                                <a
                                    className="hover:underline"
                                    style={{ color: "#0B2E4E" }}
                                    href={d.href}
                                >
                                 📄 {d.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-white border rounded-xl p-6 shadow">
                    <h3 className="font-semibold mb-3" style={{ color: "#071C30" }}>
                        Beneficios
                    </h3>
                    <ul className="space-y-2">
                        {benefits.map((b, i) => (
                            <li key={i} className="border rounded-md p-3">
                                <p className="font-medium">{b.title}</p>
                                <p className="text-sm text-gray-600">{b.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
