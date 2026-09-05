import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-600-italic.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-600.css";

import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import { App } from "./app/App";
import { router } from "./app/router";
import "./styles/index.css";
import "./styles/backgrounds.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The application root element is missing.");
}

const application = (
  <StrictMode>
    <App />
  </StrictMode>
);
const renderApp = () =>
  rootElement.dataset.prerendered === "true" &&
  rootElement.dataset.route === window.location.pathname
    ? hydrateRoot(rootElement, application)
    : createRoot(rootElement).render(application);

// Keep prerendered content visible while the initial route chunk is loading.
if (router.state.initialized) renderApp();
else {
  const unsubscribe = router.subscribe((state) => {
    if (state.initialized) {
      unsubscribe();
      renderApp();
    }
  });
}
