import { useContext, useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import Button from "../components/atoms/Button";
import Breadcrumbs from "./atoms/BreadCramp";
import { AuthContext } from "./Authenthication/AuthContext";

type ProfileFormData = {
  firstName: string;
  lastName: string;
  email: string;
};

export default function Account() {
  const { user, updateProfile, isLoading } = useContext(AuthContext);

  const [formData, setFormData] = useState<ProfileFormData>({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    email: user?.email ?? "",
  });

  const [error, setError] = useState("");

  // Synchronize form data with the current user
  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      });
    }
  }, [user]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleCancel() {
    if (!user) return;

    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });

    setError("");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    try {
      await updateProfile(formData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="my-account-page main-page">
      <div className="page-header flex flex-wrap items-center justify-between gap-5 pr-20">
        <Breadcrumbs
          items={[{ label: "Home", link: "/" }, { label: "My Account" }]}
        />

        <p className="mb-10">
          Welcome! <span className="text-primary">{user?.firstName}</span>
        </p>
      </div>

      <div className="page-content flex flex-col justify-around md:flex-row">
        {/* Sidebar */}
        <aside className="aside-bar bg-muted mb-10 flex w-full flex-col gap-y-8 px-5 py-5 text-xl md:bg-transparent md:text-[16px]">
          <div className="manage-menu flex flex-col gap-y-2">
            <h4>Manage My Account</h4>

            <span className="text-primary pl-4">My Profile</span>

            <span className="text-textmuted pl-4">Address Book</span>

            <span className="text-textmuted pl-4">My Payment Options</span>
          </div>

          <div className="my-order-menu flex flex-col gap-y-2">
            <h4>My Orders</h4>

            <span className="text-textmuted pl-4">My Returns</span>

            <span className="text-textmuted pl-4">My Cancellations</span>
          </div>

          <Link to="/wishlist">My WishList</Link>
        </aside>

        {/* Edit Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="edit-profile-form flex flex-wrap justify-center gap-x-5 gap-y-5 py-4 shadow"
        >
          <h4 className="text-primary w-full px-10 text-lg font-medium">
            Edit Your Profile
          </h4>

          <fieldset
            disabled={isLoading}
            className="flex w-full flex-wrap justify-center gap-x-5 gap-y-5"
          >
            {/* First Name */}
            <label
              htmlFor="firstName"
              className="flex w-[80%] flex-col gap-y-2"
            >
              First Name
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="bg-muted px-4 py-2"
              />
            </label>

            {/* Last Name */}
            <label htmlFor="lastName" className="flex w-[80%] flex-col gap-y-2">
              Last Name
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="bg-muted px-4 py-2"
              />
            </label>

            {/* Email */}
            <label htmlFor="email" className="flex w-[80%] flex-col gap-y-2">
              Email
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-muted px-4 py-2"
              />
            </label>
          </fieldset>

          {/* Error Message */}
          {error && (
            <p role="alert" className="w-full px-10 text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Form Buttons */}
          <div className="form-btns-div flex w-full justify-end gap-x-5 px-10">
            <button type="button" onClick={handleCancel} disabled={isLoading}>
              Cancel
            </button>

            <Button
              name={isLoading ? "Saving..." : "Save Changes"}
              btnWidth="214px"
              type="submit"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
