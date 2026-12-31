import LoginImage from "@assets/Side Image.png";
import GoogleIcon from "@assets/Icon-Google.png";

import { useContext, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { AuthContext } from "./AuthContext";
import { ToastContext } from "../atoms/ToastContext";

import Button from "../atoms/Button";

export default function SignUp() {
  const { signup, isLoading } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSignUpFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");

    try {
      await signup({
        firstName,
        lastName,
        email,
        password,
      });

      showToast("You have signed up successfully");

      navigate("/login");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong");
    }
  }

  return (
    <div className="sign_up_page flex items-center justify-center px-15 py-15 md:items-stretch md:gap-x-15 md:pl-0 lg:gap-x-32">
      <img
        className="side_image hidden flex-1 rounded-r-xl md:block md:max-w-[50vw]"
        src={LoginImage}
        alt="LoginImage"
      />

      <div className="signUp-action flex flex-1 flex-col justify-center">
        <h1 className="mb-6 text-2xl font-medium">Create an account</h1>

        <p className="mb-12 text-[16px]">Enter your details below</p>

        <form
          className="mb-12 flex flex-col gap-y-12"
          onSubmit={handleSignUpFormSubmit}
          data-testid="signup-form"
        >
          <fieldset disabled={isLoading} className="flex flex-col gap-y-12">
            <input
              className="name_input border-b-textmuted border-b outline-0"
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />

            <input
              className="border-b-textmuted border-b outline-0"
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />

            <input
              className="border-b-textmuted border-b outline-0"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              className="border-b-textmuted border-b outline-0"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />

            {error && (
              <p className="text-sm text-red-500" role="alert">
                {error}
              </p>
            )}

            <Button
              name={isLoading ? "Creating Account..." : "Create Account"}
              type="submit"
              btnWidth=""
            />

            <button
              type="button"
              className="flex justify-center border bg-white py-4"
            >
              <img className="mr-2" src={GoogleIcon} alt="" />
              Sign up with Google
            </button>
          </fieldset>
        </form>

        <p className="flex justify-around">
          Already have account?
          <Link to="/login" className="cursor-pointer">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
