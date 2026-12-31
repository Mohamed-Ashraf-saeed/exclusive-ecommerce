import BarcodeIcon from "@assets/barcode.png";
import facebookIcon from "@assets/Icon-Facebook.png";
import twitterIcon from "@assets/Icon-Twitter-w.png";
import instgramIcon from "@assets/icon-instagram-w.png";
import linkedInIcon from "@assets/Icon-Linkedin-w.png";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="bg-dark pt-20 pb-6 text-[16px] text-white">
      <div className="columns mb-20 flex flex-wrap justify-center gap-x-22 gap-y-20">
        <div className="column1 flex flex-col gap-y-6">
          <p className="text-xl font-bold">Exclusive</p>
          <p className="text-lg font-medium">Subscribe</p>
          <p className="">Get 10% off your first order</p>
        </div>
        <div className="column2 flex w-44 flex-col gap-y-6">
          <p className="text-lg font-medium">Support</p>
          <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>
        <div className="account-footer-col column3 flex flex-col gap-y-6">
          <p className="w-44 text-lg font-medium">Account</p>
          <Link to={"/account"}>My Account</Link>
          <Link to={"/signup"}>Login / Register</Link>
          <Link to={"/cart"}>Cart</Link>
          <Link to={"/Wishlist"}>Wishlist</Link>
          <Link to={"/"}>Shop</Link>
        </div>
        <div className="column4 flex flex-col gap-y-6">
          <Link to={"/"} className="text-lg font-medium">
            Quick Link
          </Link>
          <Link to={"/"}>Privacy Policy</Link>
          <Link to={"/"}>Terms Of Use</Link>
          <Link to={"/"}>FAQ</Link>
          <Link to={"/Contact"}>Contact</Link>
        </div>
        <div className="column5 mt-4 flex flex-col gap-y-6">
          <p className="w-49 text-lg font-medium">Download App </p>
          <p className="w-49.5 text-xs text-[#FAFAFA]">
            Save $3 with App New User Only
          </p>
          <img src={BarcodeIcon} alt="" />
          <div className="social_icon flex gap-x-6">
            <img src={facebookIcon} alt="facebookIcon" />
            <img src={twitterIcon} alt="twitterIcon" />
            <img src={instgramIcon} alt="instgramIcon" />
            <img src={linkedInIcon} alt="linkedInIcon" />
          </div>
        </div>
      </div>
      <div className="copy_right flex h-10 w-full flex-wrap justify-center border-t border-[#F9F9F933] px-2 pt-4 text-[#F9F9F933]">
        Copyright Rimel 2026. All right reserved
      </div>
    </footer>
  );
}
