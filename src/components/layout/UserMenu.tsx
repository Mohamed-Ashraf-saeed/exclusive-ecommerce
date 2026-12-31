import iconCancel from "@assets/icon-cancel.png";
import iconLOgOut from "@assets/Icon-logout.png";
import iconReviews from "@assets/Icon-Reviews.png";
import iconMailBag from "@assets/icon-mallbag.png";
import iconUser from "@assets/user.png";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../Authenthication/AuthContext";

export default function UserMenu() {
  const { logout } = useContext(AuthContext);
  return (
    <ul className="user-menu absolute top-[calc(100%+10px)] right-20 flex flex-col gap-y-4 rounded-sm px-9 py-6 text-white">
      <Link
        to="/account"
        className="hover:text-primary flex cursor-pointer items-center gap-x-4 transition-colors"
      >
        <img src={iconUser} alt={iconUser} className="size-6" />
        Manage My Account
      </Link>
      <Link
        to={"/order"}
        className="hover:text-primary flex cursor-pointer items-center gap-x-4 transition-colors"
      >
        <img src={iconMailBag} alt={iconMailBag} className="size-6" />
        My Order
      </Link>
      <button className="hover:text-primary flex cursor-pointer items-center gap-x-4 transition-colors">
        <img src={iconCancel} alt={iconCancel} className="size-6" />
        My Cancellations
      </button>
      <button className="hover:text-primary flex cursor-pointer items-center gap-x-4 transition-colors">
        <img src={iconReviews} alt={iconReviews} className="size-6" />
        My Reviews
      </button>
      <button
        className="hover:text-primary flex cursor-pointer items-center gap-x-4 transition-colors"
        onClick={logout}
        data-testid="logout"
      >
        <img src={iconLOgOut} alt={iconLOgOut} className="size-6" />
        Logout
      </button>
    </ul>
  );
}
