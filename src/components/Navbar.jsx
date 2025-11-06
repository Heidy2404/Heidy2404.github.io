import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? "bg-[#0B2E4E] text-white" : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
            <nav className="container mx-auto flex items-center justify-between px-4 py-3">
                <Link to="/" className="flex items-center gap-2">
                    <div
                        className="h-8 w-8 rounded-full"
                        style={{ background: "#2BA84A" }}
                        aria-hidden
                    ></div>
                    <span
                        className="font-bold tracking-wide"
                        style={{ color: "#071C30" }}
                    >
                        {t("brand")}
                    </span>
                </Link>
                <div className="flex items-center gap-2">
                    <NavLink to="/" className={linkClass}>
                        {t("menu.home")}
                    </NavLink>
                    <NavLink to="/productos" className={linkClass}>
                        {t("menu.products")}
                    </NavLink>
                    <NavLink to="/catalogo" className={linkClass}>
                        {t("menu.catalog")}
                    </NavLink>
                    <NavLink to="/info" className={linkClass}>
                        {t("menu.info")}
                    </NavLink>
                    <NavLink to="/contacto" className={linkClass}>
                        {t("menu.contact")}
                    </NavLink>
                    <NavLink to="/ubicacion" className={linkClass}>
                        {t("menu.locations")}
                    </NavLink>
                    <NavLink to="/nosotros" className={linkClass}>
                       {t("Nosotros")}
                    </NavLink>

                    <button
                        onClick={() =>
                        i18n.changeLanguage(i18n.language === "es" ? "zh" : "es")
                        }
                        className="ml-2 px-3 py-2 text-sm border rounded-md hover:bg-gray-100"
                    >
                        {i18n.language === "es" ? "中文" : "ES"}
                    </button>
                </div>
            </nav>
        </header>
    );
}
