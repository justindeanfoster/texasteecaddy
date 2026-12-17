import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import Customize from "./pages/Customize";

// Tiny path router: the site only has two pages.
const path = window.location.pathname.replace(/\/+$/, "");
const Page = path === "/customize" ? Customize : App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
