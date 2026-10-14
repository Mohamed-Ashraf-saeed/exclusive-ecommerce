import { createContext } from "react";

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContext = {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
};

export const AuthContext = createContext<AuthContext>({
  user: null,
  login: () => false,
  logout: () => {},
  signup: () => false,
});
