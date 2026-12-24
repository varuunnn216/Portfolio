import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./app.css";
import App from "./App.jsx";

const rootEl = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== "<!--app-html-->") {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
