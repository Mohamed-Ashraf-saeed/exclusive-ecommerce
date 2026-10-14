import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import AuthProvider from "./contexts/AuthContextProvider.tsx";
import CartContextProvider from "./contexts/CartContextProvider.tsx";
import WishProvider from "./contexts/WishlistContextProvider.tsx";
import ToastContextProvider from "./contexts/ToastProvider.tsx";
import ScrollToTop from "./components/atoms/ScrollToTop.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ToastContextProvider>
        <AuthProvider>
          <CartContextProvider>
            <WishProvider>
              <ScrollToTop />
              <App />
            </WishProvider>
          </CartContextProvider>
        </AuthProvider>
      </ToastContextProvider>
    </BrowserRouter>
  </StrictMode>,
);
