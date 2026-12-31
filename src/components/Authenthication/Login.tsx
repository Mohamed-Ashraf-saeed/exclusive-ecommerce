import LoginImage from "@assets/Side Image.png";

import { useContext, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { AuthContext } from "./AuthContext";
import Button from "../atoms/Button";

export default function Login() {
  const { login, isLoading } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  async function handleLoginFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");

    try {
      await login(email, password);

      navigate(location.state?.from?.pathname || "/", {
        replace: true,
      });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong");
    }
  }

  return (
    <div className="login_page flex items-center justify-center px-15 py-15 md:items-stretch md:gap-x-15 md:pl-0 lg:gap-x-32">
      <img
        className="side_image hidden flex-1 rounded-r-xl md:block md:max-w-[50vw]"
        src={LoginImage}
        alt="LoginImage"
      />

      <div className="login_action flex flex-1 flex-col justify-center">
        <h1 className="mb-6 text-2xl font-medium">Log in to Exclusive</h1>

        <p className="mb-12 text-[16px]">Enter your details below</p>

        <form
          className="flex flex-col gap-y-12"
          onSubmit={handleLoginFormSubmit}
          data-testid="login-form"
        >
          <fieldset disabled={isLoading} className="flex flex-col gap-y-12">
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
            />

            {error && (
              <p className="text-sm text-red-500" role="alert">
                {error}
              </p>
            )}

            <div className="button_div flex flex-col justify-between gap-y-6 sm:flex-row">
              <Button
                name={isLoading ? "Logging in..." : "Log In"}
                btnWidth="143px"
                type="submit"
              />

              <button type="button">Forget Password?</button>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
