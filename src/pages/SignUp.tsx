import LoginImage from "@assets/Side Image.png";
import GoogleIcon from "@assets/Icon-Google.png";
import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/atoms/Button";

export default function SignUp() {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  function HandleSignUpFormSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    signup(name, email, password);
    navigate(location.state?.from?.pathname || "/");
  }

  return (
    <div className="sign_up_page flex items-center justify-center px-15 py-15 md:items-stretch md:gap-x-15 md:pl-0 lg:gap-x-32">
      <img
        className="side_image hidden flex-1 rounded-r-xl md:block md:max-w-[50vw]"
        src={LoginImage}
        alt="LoginImage"
      />
      <div className="signUp-action flex flex-1 flex-col justify-center">
        <h1 className="mb-6 text-2xl font-medium"> Create an account </h1>
        <p className="mb-12 text-[16px]">Enter your details below</p>
        <form
          className="mb-12 flex flex-col gap-y-12"
          onSubmit={HandleSignUpFormSubmit}
          data-testid="signup-form"
        >
          <input
            className="name_input border-b-textmuted border-b outline-0"
            type="text"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
          <Button name="Create Account" type="submit" btnWidth="" />

          <button className="flex justify-center border bg-white py-4">
            <img className="mr-2" src={GoogleIcon} alt="" />
            Sign up with Google
          </button>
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
