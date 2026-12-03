import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { PortfolioProvider } from "./context/PortfolioContext.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
   <React.StrictMode>
      <BrowserRouter>
         <PortfolioProvider>
            <App />
         </PortfolioProvider>
      </BrowserRouter>
   </React.StrictMode>
);

// Analytics is not needed for first paint: load it once the page is idle.
const loadAnalytics = () => import("./lib/analytics").then((m) => m.initAnalytics()).catch(() => {});
window.addEventListener(
   "load",
   () => ("requestIdleCallback" in window ? window.requestIdleCallback(loadAnalytics, { timeout: 5000 }) : setTimeout(loadAnalytics, 3000)),
   { once: true },
);
