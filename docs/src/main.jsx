import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./scss/main.scss";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { I18nProvider } from "./context/I18nContext";
import { ToastProvider } from "./context/ToastContext";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <BrowserRouter>
            <I18nProvider>
                <ToastProvider>
                    <AuthProvider>
                        <CartProvider>
                            <App />
                        </CartProvider>
                    </AuthProvider>
                </ToastProvider>
            </I18nProvider>
        </BrowserRouter>
    </React.StrictMode>
);
