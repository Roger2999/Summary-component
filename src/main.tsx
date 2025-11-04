import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CardApp } from "./CardApp";
import "./index.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CardApp />
  </StrictMode>
);
