import HeaderNav from "../components/header-components/HeaderNav";
import SearchBar from "../components/header-components/SearchBar";
import WhishList from "@assets/whishlist.png";
import CartIcon from "@assets/cart1.png";
import userIcon from "@assets/user.png";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../contexts/CartContext";
import { wishContext } from "../contexts/WishlistContext";
import UserMenu from "../components/header-components/UserMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user } = useContext(AuthContext);
  const { cartContent } = useContext(CartContext);
  const { wishContent } = useContext(wishContext);
  const navigate = useNavigate();

  return (
    <header className="border-muted relative flex h-25 flex-wrap items-end justify-around border-2 py-4">
      <h1 className="hero text-xl font-bold"> Exclusive</h1>
      {/* ====================================== nav menu  */}
      <HeaderNav isMenuOpen={menuOpen} />
      <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>
      {/* =========================================================  */}
      <SearchBar />
      {/* ============================================================  */}
      <div className="header_icons_dev flex items-center gap-x-3">
        {/* =============================== wish icon  */}
        <button
          disabled={wishContent.length === 0}
          onClick={() => navigate("/wishlist")}
          className="header-icon hover:bg-muted relative"
        >
          {wishContent.length > 0 && (
            <span className="bg-primary absolute -top-1.5 -left-1 h-5 w-5 rounded-full p-1 text-[10px] text-white">
              {wishContent.length}
            </span>
          )}
          <img src={WhishList} alt="WhishList" />
        </button>
        {/* ======================================== cart icon  */}
        <button
          onClick={() => navigate("/cart")}
          className="header-icon hover:bg-muted relative"
        >
          {cartContent.length > 0 && (
            <span
              className="bg-primary absolute -top-1 -left-1 h-5 w-5 rounded-full p-1 text-[10px] text-white"
              data-testid="cart-count"
            >
              {cartContent.length}
            </span>
          )}
          <img src={CartIcon} alt="CartIcon" role="button" />
        </button>
        {/* ============================================== userIcon  */}
        {user && (
          <button
            className="bg-primary header-icon"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >
            <img src={userIcon} alt="CartIcon" />
            {userMenuOpen && <UserMenu />}
          </button>
        )}
      </div>
    </header>
  );
}
