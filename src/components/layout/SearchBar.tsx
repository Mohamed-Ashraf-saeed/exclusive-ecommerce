import SearchIcon from "@assets/searchicon.png";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [searchQuery, setsearchQuery] = useState("");
  const navigate = useNavigate();

  function onsubmitHandler(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalizedQuery = searchQuery.trim();

    if (!normalizedQuery) {
      navigate("/");
      return;
    }

    const searchParams = new URLSearchParams({
      q: normalizedQuery,
    });

    navigate(`/products?${searchParams.toString()}`);
  }
  return (
    <form
      className="bg-muted relative order-2 mt-2 flex w-full p-1.5 sm:w-auto lg:order-0"
      onSubmit={(e) => onsubmitHandler(e)}
    >
      <input
        data-testid="search-input"
        type="text"
        value={searchQuery}
        onChange={(e) => setsearchQuery(e.target.value)}
        placeholder="What are you looking for?"
        className="text-textmuted w-full rounded-lg py-1 pr-17 pl-5"
      />

      <img
        src={SearchIcon}
        alt="Search"
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 transform"
      />
    </form>
  );
}
