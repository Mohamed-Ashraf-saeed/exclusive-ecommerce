import { createContext } from "react";

type ToastContextType = {
  toastMessage: string | null;
  showToast: (message: string) => void;
};

export const ToastContext = createContext<ToastContextType>({
  toastMessage: null,
  showToast: () => {},
});
