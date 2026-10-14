import { useNavigate } from "react-router-dom";

type HeaderNavProps = {
  isMenuOpen: boolean;
};

export default function HeaderNav({ isMenuOpen }: HeaderNavProps) {
  const navigate = useNavigate();

  return (
    <ul
      className={`${isMenuOpen ? "bg-muted absolute top-[calc(100%+10px)] left-2 flex flex-col gap-y-6 px-15 py-2" : "hidden"} items-end gap-x-12 md:flex`}
    >
      <li>
        <button
          className="hover:text-primary cursor-pointer transition-colors"
          onClick={() => navigate("/")}
        >
          Home
        </button>
      </li>
      <li>
        <button
          className="hover:text-primary cursor-pointer transition-colors"
          onClick={() => navigate("/contact")}
        >
          Contact
        </button>
      </li>
      <li>
        <button
          className="hover:text-primary cursor-pointer transition-colors"
          onClick={() => navigate("/about")}
        >
          About
        </button>
      </li>
      <li>
        <button
          className="hover:text-primary cursor-pointer transition-colors"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </button>
      </li>
    </ul>
  );
}
