
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import Router from "./router/Router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router />
    {/* Mesure d'audience Vercel, sans cookie */}
    <Analytics />
  </StrictMode>
);
