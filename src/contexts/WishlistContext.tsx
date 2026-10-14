import { createContext } from "react";

type wishContextType = {
  wishContent: string[];
  addToWish: (addedId: string) => void;
  removeFromWish: (removedId: string) => void;
  clearWish: () => void;
  isInWish: (searchedId: string) => boolean;
};

export const wishContext = createContext<wishContextType>({
  wishContent: [],
  addToWish: () => {},
  removeFromWish: () => {},
  clearWish: () => {},
  isInWish: () => false,
});
