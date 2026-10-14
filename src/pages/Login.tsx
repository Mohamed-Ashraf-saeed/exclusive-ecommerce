import LoginImage from "@assets/Side Image.png";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../components/atoms/Button";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  function HandleLoginFormSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    login(email, password);
    navigate(location.state?.from?.pathname || "/");
  }

  return (
    <div className="login_page flex items-center justify-center px-15 py-15 md:items-stretch md:gap-x-15 md:pl-0 lg:gap-x-32">
      <img
        className="side_image hidden flex-1 rounded-r-xl md:block md:max-w-[50vw]"
        src={LoginImage}
        alt="LoginImage"
      />
      <div className="login_action flex flex-1 flex-col justify-center">
        <h1 className="mb-6 text-2xl font-medium"> Log in to Exclusive </h1>
        <p className="mb-12 text-[16px]">Enter your details below</p>
        <form
          className="flex flex-col gap-y-12"
          onSubmit={HandleLoginFormSubmit}
          data-testid="login-form"
        >
          <input
            className="border-b-textmuted border-b outline-0"
            type="text"
            placeholder="Email or Phone Number "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="border-b-textmuted border-b outline-0"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="button_div flex flex-col justify-between gap-y-6 sm:flex-row">
            <Button name="Log In" btnWidth="143px" type="submit" />
            <button>Forget Password?</button>
          </div>
        </form>
      </div>
    </div>
  );
}
