import { wishContext } from "./WishlistContext";
import { useState, type ReactNode, useEffect } from "react";

type WishContextProviderProps = {
  children: ReactNode;
};

const Wish_STORAGE_KEY = "exclusive-wish";

export default function WishProvider({ children }: WishContextProviderProps) {
  const [wishContent, setWishContent] = useState<string[]>(() => {
    const savedWish = localStorage.getItem(Wish_STORAGE_KEY);
    return savedWish ? JSON.parse(savedWish) : [];
  });

  useEffect(() => {
    localStorage.setItem(Wish_STORAGE_KEY, JSON.stringify(wishContent));
  }, [wishContent]);
  //   ================================================================================
  function addToWish(addedId: string) {
    if (wishContent.includes(addedId)) return;
    setWishContent([...wishContent, addedId]);
  }

  function removeFromWish(removedId: string) {
    setWishContent(wishContent.filter((wishId) => wishId !== removedId));
  }

  function clearWish() {
    setWishContent([]);
  }

  function isInWish(searchedId: string) {
    return wishContent.includes(searchedId);
  }
  return (
    <wishContext.Provider
      value={{ wishContent, addToWish, removeFromWish, clearWish, isInWish }}
    >
      {children}
    </wishContext.Provider>
  );
}
