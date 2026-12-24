import { createRoot } from "react-dom/client";
import "./globals.css";
import { App } from "./App";

// Ask the browser not to clear saved progress when space runs low (no prompt on most browsers).
try { void navigator.storage?.persist?.(); } catch { /* not supported */ }

createRoot(document.getElementById("root")!).render(<App />);
