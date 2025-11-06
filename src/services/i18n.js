import i18n from "i18next";
import { initReactI18next } from "react-i18next";


const resources = {
    es: {
        translation: {
            brand: "TRE ÁRBOL",
            menu: { home: "Inicio", products: "Productos", catalog: "Catálogo de colores", info: "Más información", contact: "Contacto", locations: "Ubicación" },
            hero: { title: "Pinturas de calidad y durabilidad", subtitle: "Para interiores, exteriores e impermeabilizantes.", ctaPrimary: "Ver productos", ctaSecondary: "Catálogo de colores" },
            features: { coverage: "Cobertura superior", durability: "Alta durabilidad", sustainable: "Compromiso sustentable", performance: "Rendimiento óptimo" }
        }
    },
    zh: {
        translation: {
            brand: "三树涂料",
            menu: { home: "首页", products: "产品", catalog: "颜色目录", info: "更多信息", contact: "联系", locations: "位置" },
            hero: { title: "高品质耐久涂料", subtitle: "适用于室内、室外和防水。", ctaPrimary: "查看产品", ctaSecondary: "颜色目录" },
            features: { coverage: "优秀遮盖力", durability: "持久耐用", sustainable: "可持续承诺", performance: "卓越性能" }
        }
    }
};


i18n.use(initReactI18next).init({ resources, lng: "es", fallbackLng: "es", interpolation: { escapeValue: false } });
export default i18n;