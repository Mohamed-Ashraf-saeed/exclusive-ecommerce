import { Routes, Route } from "react-router-dom";
import WhishList from "./components/wish/WishList";

import CartTester from "./tests/CartTester";
import Toast from "./components/atoms/Toast";
import TopBar from "./components/layout/TopBar";
import Header from "./components/layout/Header";
import Home from "./components/home-page-secs/Home";
import Login from "./components/Authenthication/Login";
import SignUp from "./components/Authenthication/SignUp";
import Cart from "./components/cart/Cart";
import Products from "./components/product/Products";
import ProductDetail from "./components/product/ProductDetail";
import OrderCompleted from "./components/order/OrderCompleted";
import Order from "./components/order/Order";
import About from "./components/about/About";
import Contact from "./components/Contact";
import NotFound from "./components/NotFound";
import Footer from "./components/layout/Footer";
import ProtectedRoute from "./routes/ProtectedRoute";
import OrderDetails from "./components/order/OrderDetails";
import Account from "./components/Account";
import CheckOut from "./components/cart/CheckOut";
function App() {
  return (
    <>
      <TopBar />
      <Header />
      <Toast />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<WhishList />} />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <CheckOut />
            </ProtectedRoute>
          }
        />
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/order-complete/:orderId" element={<OrderCompleted />} />
        <Route path="/order" element={<Order />} />
        <Route
          path="/order/:orderId"
          element={
            <ProtectedRoute>
              <OrderDetails />
            </ProtectedRoute>
          }
        />{" "}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/test" element={<CartTester />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
