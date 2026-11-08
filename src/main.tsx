import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";

import { AppProviders } from "@/app/providers/AppProviders";

import { setupHttp } from "@/app/config/http.setup";

// Antes de renderizar: ninguna petición debe salir sin interceptores
setupHttp();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>,
);