import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css"; // Tailwind
import "./services/i18n"; // i18n (si no existe, crea el archivo de abajo)

// En desarrollo: boundary simple para mostrar errores en UI
class DevErrorBoundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <pre
          style={{
            whiteSpace: "pre-wrap",
            padding: 16,
            background: "#fee",
            color: "#600",
          }}
        >
          {String(this.state.error?.stack || this.state.error)}
        </pre>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <DevErrorBoundary>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </DevErrorBoundary>
);
