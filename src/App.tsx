import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CheckOut from "./pages/CheckOut";
import ProtectedRoute from "./routes/ProtectedRoute";
import Account from "./pages/Account";
import OrderCompleted from "./pages/OrderCompleted";
import WhishList from "./pages/WishList";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import NotFound from "./pages/NotFound";
import Cart from "./pages/Cart";
import Footer from "./layout/Footer";
import TopBar from "./layout/TopBar";
import Header from "./layout/Header";
import CartTester from "./tests/CartTester";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Toast from "./components/atoms/Toast";
import SearchResults from "./pages/SearchResult";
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

        <Route path="/search" element={<SearchResults />} />

        <Route path="/products" element={<h1>Products</h1>} />
        <Route path="/product/:id" element={<ProductDetail />} />

        <Route path="/order-complete" element={<OrderCompleted />} />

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
