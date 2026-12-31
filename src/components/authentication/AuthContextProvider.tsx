import { useEffect, useState, type ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import { authService } from "../../services/authService";

import type {
  User,
  SignupData,
  UpdateProfileData,
} from "../../types/auth.types";

type AuthProviderProps = {
  children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const [isInitializing, setIsInitializing] = useState(true);

  const [isLoading, setIsLoading] = useState(false);

  // Restore User Session

  useEffect(() => {
    let isMounted = true;

    async function initializeAuth() {
      try {
        const currentUser = await authService.getCurrentUser();

        if (isMounted) {
          setUser(currentUser);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    }

    initializeAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  // Login

  async function login(email: string, password: string) {
    setIsLoading(true);

    try {
      const loggedInUser = await authService.login(email, password);

      setUser(loggedInUser);
    } finally {
      setIsLoading(false);
    }
  }

  // Signup

  async function signup(data: SignupData) {
    setIsLoading(true);

    try {
      await authService.signup(data);
    } finally {
      setIsLoading(false);
    }
  }

  // Logout

  async function logout() {
    setIsLoading(true);

    try {
      await authService.logout();

      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }
  // Update Profile

  async function updateProfile(data: UpdateProfileData) {
    setIsLoading(true);

    try {
      const updatedUser = await authService.updateProfile(data);

      setUser(updatedUser);
    } finally {
      setIsLoading(false);
    }
  }

  // ========================================

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isInitializing,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
