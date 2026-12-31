export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
};

export type SignupData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoading: boolean;

  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: UpdateProfileData) => Promise<void>;
};

export type UpdateProfileData = {
  firstName: string;
  lastName: string;
  email: string;
};
