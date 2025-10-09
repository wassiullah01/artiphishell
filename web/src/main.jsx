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
    <BrowserRouter basename="/artiphishell">
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
