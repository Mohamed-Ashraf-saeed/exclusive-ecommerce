import type { User, SignupData, UpdateProfileData } from "../types/auth.types";

type Account = User & {
  password: string;
};

const ACCOUNTS_STORAGE_KEY = "exclusive-account";  
const SESSION_STORAGE_KEY = "exclusive-session";

// Storage Helpers

function getAccounts(): Account[] {
  const storedAccounts = localStorage.getItem(ACCOUNTS_STORAGE_KEY);

  return storedAccounts ? JSON.parse(storedAccounts) : [];
}

function saveAccounts(accounts: Account[]) {
  localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
}

// Auth Services

async function login(email: string, password: string): Promise<User> {
  const normalizedEmail = email.trim().toLowerCase();

  const accounts = getAccounts();

  const account = accounts.find(
    (account) => account.email.trim().toLowerCase() === normalizedEmail,
  );

  if (!account || account.password !== password) {
    throw new Error("Invalid email or password");
  }

  const user: User = {
    id: account.id,
    firstName: account.firstName,
    lastName: account.lastName,
    email: account.email,
  };

  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));

  return user;
}

// ========================================

async function signup(data: SignupData): Promise<void> {
  const accounts = getAccounts();

  const normalizedEmail = data.email.trim().toLowerCase();

  const existingAccount = accounts.find(
    (account) => account.email.trim().toLowerCase() === normalizedEmail,
  );

  if (existingAccount) {
    throw new Error("Email already exists");
  }

  const newAccount: Account = {
    id: crypto.randomUUID(),
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: normalizedEmail,
    password: data.password,
  };

  saveAccounts([...accounts, newAccount]);
}

// ========================================

async function logout(): Promise<void> {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

// ========================================

async function getCurrentUser(): Promise<User | null> {
  const storedUser = localStorage.getItem(SESSION_STORAGE_KEY);

  return storedUser ? JSON.parse(storedUser) : null;
}

// ========================================

async function updateProfile(data: UpdateProfileData): Promise<User> {
  const storedUser = await getCurrentUser();

  if (!storedUser) {
    throw new Error("User is not authenticated");
  }

  const accounts = getAccounts();

  const normalizedEmail = data.email.trim().toLowerCase();

  const emailExists = accounts.some(
    (account) =>
      account.id !== storedUser.id &&
      account.email.toLowerCase() === normalizedEmail,
  );

  if (emailExists) {
    throw new Error("Email already exists");
  }

  const updatedUser: User = {
    ...storedUser,
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: normalizedEmail,
  };

  const updatedAccounts = accounts.map((account) =>
    account.id === storedUser.id ? { ...account, ...updatedUser } : account,
  );

  saveAccounts(updatedAccounts);

  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updatedUser));

  return updatedUser;
}

// ========================================

export const authService = {
  login,
  signup,
  logout,
  getCurrentUser,
  updateProfile,
};
