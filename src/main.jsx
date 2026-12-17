import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
// Order matters: kit base, then the Era theme (palette + tokens), then our overrides.
import "./styles/kit.css";
import "./styles/theme.css";
import "./styles/abinandana.css";
import "./styles/pages.css";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
