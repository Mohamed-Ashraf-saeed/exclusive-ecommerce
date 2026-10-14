import { useContext } from "react";
import Button from "../components/atoms/Button";
import Breadcrumbs from "../components/BreadCramp";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Account() {
  const { user } = useContext(AuthContext);
  return (
    <div className="my-account-page main-page">
      <div className="page-header flex flex-wrap items-center justify-between pr-20">
        <Breadcrumbs
          items={[{ label: "Home", link: "/" }, { label: "My Account" }]}
        />
        <p className="mb-10">
          Welcome!<span className="text-primary">{user?.name}</span>
        </p>
      </div>
      <div className="page-content flex flex-col justify-around md:flex-row">
        <aside className="aside-bar bg-muted mb-10 flex w-full flex-col gap-y-8 px-5 py-5 text-xl md:bg-transparent md:text-[16px]">
          <div className="manage-menu flex flex-col gap-y-2">
            <h4>Manage My Account</h4>
            <span className="text-textmuted pl-4">My Profile</span>
            <span className="text-textmuted pl-4">Address Book</span>
            <span className="text-textmuted pl-4">My Payment Options</span>
          </div>
          {/* ============================ */}
          <div className="my-order-menu flex flex-col gap-y-2">
            <h4>My Orders</h4>
            <span className="text-textmuted pl-4">My Returns</span>
            <span className="text-textmuted pl-4">My Cancellations</span>
          </div>
          <Link to={"/wishlist"} className="">
            My WishList
          </Link>
        </aside>

        <form className="edit-profile-form flex flex-wrap justify-center gap-x-5 gap-y-5 py-4 shadow">
          <h4 className="text-primary w-full px-10 text-lg font-medium">
            Edit Your Profile
          </h4>
          <label
            htmlFor="Fname"
            className="flex w-[80%] flex-col gap-y-2 md:w-[40%]"
          >
            First Name
            <input
              type="text"
              id="Fname"
              placeholder="md"
              className="bg-muted px-4 py-2"
            />
          </label>

          <label
            htmlFor="Lname"
            className="flex w-[80%] flex-col gap-y-2 md:w-[40%]"
          >
            Last Name
            <input
              type="text"
              id="Lname"
              placeholder="Ashrf"
              className="bg-muted px-4 py-2"
            />
          </label>

          <label
            htmlFor="Email"
            className="flex w-[80%] flex-col gap-y-2 md:w-[40%]"
          >
            Email
            <input
              type="email"
              id="Email"
              placeholder="md112222@gmail.com"
              className="bg-muted px-4 py-2"
            />
          </label>

          <label
            htmlFor="Address"
            className="flex w-[80%] flex-col gap-y-2 md:w-[40%]"
          >
            Address
            <input
              type="text"
              id="Address"
              placeholder="Kingston, 5236, United State"
              className="bg-muted px-4 py-2"
            />
          </label>
          <label className="Password-Changes flex w-[80%] flex-col gap-y-8">
            Password Changes
            <input
              type="password"
              id="cPassword"
              placeholder="current password"
              className="bg-muted px-4 py-2"
            />
            <input
              type="password"
              id="nPassword"
              placeholder="New Password"
              className="bg-muted px-4 py-2"
            />
            <input
              type="password"
              id="cnPassword"
              placeholder="confirm New Password"
              className="bg-muted px-4 py-2"
            />
          </label>
          <div className="form-btns-div flex w-full justify-end gap-x-5 px-10">
            <button type="button"> Cancel </button>
            <Button name="Save Changes" btnWidth="214px" type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
}
