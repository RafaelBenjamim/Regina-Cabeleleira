import React from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import App from "./App.jsx";

// Ponto de entrada da aplicação React
const raiz = document.getElementById("root");
createRoot(raiz).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
