import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState(null);

  const submit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        try {
        await new Promise((r) => setTimeout(r, 500));
        console.log("Contacto:", data);
        setStatus("ok");
        e.currentTarget.reset();
        } catch {
        setStatus("error");
        }
    };

  return (
        <section className="container mx-auto px-4 py-10 max-w-3xl">
            <h2 className="text-2xl font-bold" style={{ color: "#071C30" }}>
                Contacto
            </h2>
            <form
                onSubmit={submit}
                className="bg-white border rounded-xl p-6 shadow grid gap-4 mt-4"
            >
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm">Nombre*</label>
                        <input
                            name="nombre"
                            required
                            className="mt-1 w-full border rounded-md px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="text-sm">Email*</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="mt-1 w-full border rounded-md px-3 py-2"
                        />
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm">Teléfono</label>
                        <input
                         name="telefono"
                         className="mt-1 w-full border rounded-md px-3 py-2"
                        />
                    </div>
                    <div>
                        <label className="text-sm">Empresa</label>
                        <input
                         name="empresa"
                         className="mt-1 w-full border rounded-md px-3 py-2"
                        />
                    </div>
                </div>
                <div>
                    <label className="text-sm">Asunto*</label>
                    <input
                        name="asunto"
                        required
                        className="mt-1 w-full border rounded-md px-3 py-2"
                    />
                </div>
                <div>
                    <label className="text-sm">Mensaje*</label>
                    <textarea
                        name="mensaje"
                        required
                        rows="5"
                        className="mt-1 w-full border rounded-md px-3 py-2"
                    ></textarea>
                </div>
                <div className="flex items-center gap-2">
                    <input type="checkbox" required id="priv" />
                    <label htmlFor="priv" className="text-sm">
                        Acepto la política de privacidad
                    </label>
                </div>
                <button
                 className="text-white rounded-md px-5 py-2 font-medium"
                 style={{ background: "#2BA84A" }}
                >
                 Enviar
                </button>
                {status === "ok" && (
                 <p className="text-green-600">¡Gracias! Tu mensaje fue enviado.</p>
                )}
                {status === "error" && (
                    <p className="text-red-600">
                        Ocurrió un error al enviar. Intenta más tarde.
                    </p>
                )}
            </form>
        </section>
    );
}
