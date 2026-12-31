import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";

import ScrollToTop from "./components/atoms/ScrollToTop.tsx";
import ToastContextProvider from "./components/atoms/ToastProvider.tsx";
import AuthProvider from "./components/Authenthication/AuthContextProvider.tsx";
import CartContextProvider from "./components/cart/CartContextProvider.tsx";
import WishProvider from "./components/wish/WishlistContextProvider.tsx";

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
