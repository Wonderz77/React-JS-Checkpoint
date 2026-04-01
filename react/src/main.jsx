// Import React core libraries
import React from "react";
import ReactDOM from "react-dom/client";

// Import Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";

// Import the main App component
import App from "./App";

// Import CSS styling
import "./App.css";

// Create the root element
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Render the App component */}
    <App />
  </React.StrictMode>
);