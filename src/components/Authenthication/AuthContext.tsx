import { createContext } from "react";
import type { AuthContextType } from "../../types/auth.types";

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isInitializing: true,
  isLoading: false,

  login: async () => {
    throw new Error("AuthProvider is missing");
  },

  signup: async () => {
    throw new Error("AuthProvider is missing");
  },

  logout: async () => {
    throw new Error("AuthProvider is missing");
  },
  updateProfile: async () => {
    throw new Error("AuthProvider is missing");
  },
});
