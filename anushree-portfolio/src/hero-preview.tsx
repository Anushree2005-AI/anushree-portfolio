import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HeroPreview from "./HeroPreview";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HeroPreview />
  </StrictMode>,
);
