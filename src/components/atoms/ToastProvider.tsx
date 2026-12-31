import { useEffect, useState, type ReactNode } from "react";
import { ToastContext } from "./ToastContext";

type ToastContextProviderProps = {
  children: ReactNode;
};

export default function ToastContextProvider({
  children,
}: ToastContextProviderProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function showToast(message: string) {
    setToastMessage(message);
  }

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <ToastContext.Provider value={{ showToast, toastMessage }}>
      {children}
    </ToastContext.Provider>
  );
}
