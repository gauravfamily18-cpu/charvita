import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { requestForToken } from "./firebase.ts";

requestForToken();

createRoot(document.getElementById("root")!).render(<App />);
