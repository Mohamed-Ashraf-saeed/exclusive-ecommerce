import { useContext } from "react";
import { ToastContext } from "../../contexts/ToastContext";

export default function Toast() {
  const { toastMessage } = useContext(ToastContext);
  if (!toastMessage) return null;

  return (
    <div className="fixed top-5 right-5 z-50 rounded-md bg-green-500 px-5 py-3 text-white shadow-lg">
      <span className="bg-primary mr-4 rounded-full p-1">✔️</span>
      {toastMessage}
    </div>
  );
}
