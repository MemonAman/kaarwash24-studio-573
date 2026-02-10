import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Handle HMR for Vite
if (import.meta.hot) {
  import.meta.hot.accept("./App", (module) => {
    const NewApp = module.default;
    root.render(
      <React.StrictMode>
        <NewApp />
      </React.StrictMode>
    );
  });
}
