import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/familjen-grotesk";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/pages.css";
import "./styles/home.css";
import App from "./App.jsx";

// Hash routing only for the single-file preview build; Vercel uses clean URLs.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
);
