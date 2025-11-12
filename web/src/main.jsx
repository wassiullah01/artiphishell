import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

// Global styles
import "./styles/variables.css";
import "./styles/base.css";
import "./styles/animations.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename="/artiphishell">   GitHub Pages deployment with custom domain
    {/* <BrowserRouter>   // Surge deployment with custom domain */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
