// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";               // opcional: añade .jsx para evitar dudas
import { AuthProvider } from "./context/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>                       {/* 👈 Envuelve la app */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
