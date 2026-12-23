import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import "./styles/tokens.css";
import "./styles/components.css";
import "./styles/ui.css";
import "./styles/app.css";
import "./styles/auth.css";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ToastContainer, toast } from "react-toastify";


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <ToastContainer position="bottom-right" />
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
