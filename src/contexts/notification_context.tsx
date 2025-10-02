/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useCallback } from "react";
import { Toaster, toast } from "sonner";

type ToastType = "success" | "error" | "info";

interface NotificationContextType {
  showToast: (message: string, type: ToastType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const showToast = useCallback((message: string, type: ToastType) => {
    switch (type) {
      case "success":
        toast.success(message);
        break;
      case "error":
        toast.error(message);
        break;
      case "info":
        toast.info(message);
        break;
      default:
        toast(message);
    }
  }, []);

  return (
    <NotificationContext.Provider value={{ showToast }}>
      {children}
      <Toaster position="top-right" richColors closeButton />
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within NotificationProvider"
    );
  }
  return context;
};