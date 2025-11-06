import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
        <section>
            {/* Hero */}
            <div
                className="relative overflow-hidden text-white"
                style={{ background: "#0B2E4E" }}
            >
                <div className="bg-gradient-to-br from-[#071C30] via-[#0B2E4E] to-[#3471A6]">
                    <div className="container mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-8 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                                {t("hero.title")}
                            </h1>
                            <p className="mt-3 text-white/90 max-w-prose">
                                {t("hero.subtitle")}
                            </p>
                            <div className="mt-6 flex gap-3">
                                <Link
                                    to="/productos"
                                    className="px-5 py-3 rounded-lg font-medium"
                                    style={{ background: "#2BA84A" }}
                                >
                                    {" "}
                                    {t("hero.ctaPrimary")}{" "}
                                </Link>
                                <Link
                                    to="/catalogo"
                                    className="px-5 py-3 rounded-lg font-medium bg-white/10 hover:bg-white/20"
                                    >
                                    {t("hero.ctaSecondary")}
                                </Link>
                            </div>
                        </motion.div>
                        <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="h-64 md:h-80 lg:h-full"
                            >
                            <div
                                className="h-full rounded-xl shadow-lg"
                                style={{
                                background:
                                    "conic-gradient(from 180deg at 50% 50%, #39B85B, rgba(255,255,255,0.15), #0B2E4E)",
                                }}
                            ></div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="container mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                {
                    title: t("features.coverage"),
                    desc: "Acabado uniforme y profesional.",
                },
                {
                    title: t("features.durability"),
                    desc: "Resistencia superior al paso del tiempo.",
                },
                {
                    title: t("features.sustainable"),
                    desc: "Formulaciones enfocadas en el ambiente.",
                },
                {
                    title: t("features.performance"),
                    desc: "Menos manos, más rendimiento.",
                },
                ].map((f, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="bg-white rounded-xl p-6 shadow border"
                >
                    <h3 className="font-semibold" style={{ color: "#071C30" }}>
                        {f.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
                </motion.div>
                ))}
            </div>
        </section>
    );
}
