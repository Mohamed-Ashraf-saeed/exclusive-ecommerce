import { useContext, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { ToastContext } from "./ToastContext";

type User = {
  id: string;
  name: string;
  email: string;
};

type Account = {
  id: string;
  name: string;
  email: string;
  password: string;
};

type AuthProvideProps = {
  children: ReactNode;
};

const Accounts_STORAGE_KEY = "exclusive-account";

export default function AuthProvider({ children }: AuthProvideProps) {
  const { showToast } = useContext(ToastContext);
  const [user, setUser] = useState<User | null>(null);
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const storedAccounts = localStorage.getItem(Accounts_STORAGE_KEY);
    return storedAccounts ? JSON.parse(storedAccounts) : [];
  }); // ================================================
  function login(email: string, password: string) {
    const findUser = accounts.find(
      (account) =>
        account.email.trim().toLowerCase() === email.trim().toLowerCase(),
    );
    if (!findUser) return false;
    if (findUser.password !== password) return false;

    setUser({
      id: findUser.id,
      name: findUser.name,
      email: findUser.email,
    });
    return true;
  }

  function signup(name: string, email: string, password: string) {
    const isExcist = accounts.find(
      (account) => account.email.toLowerCase() === email.toLowerCase(),
    );
    if (isExcist) return false;
    const newAccount: Account = {
      id: crypto.randomUUID(),
      name: name,
      email: email,
      password: password,
    };
    const updatedAccounts = [...accounts, newAccount];

    setAccounts(updatedAccounts);

    localStorage.setItem(Accounts_STORAGE_KEY, JSON.stringify(updatedAccounts));
    showToast("You have Signed up successfully");
    return true;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
}
