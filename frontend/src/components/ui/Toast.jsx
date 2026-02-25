import React, { useState, useCallback } from "react";
import { ToastContext } from "../../hooks/useToast";
import { CheckCircle2, AlertTriangle, XCircle, Info } from "lucide-react"; // icons

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-white" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-white" />;
      case "error":
        return <XCircle className="w-5 h-5 text-white" />;
      case "info":
        return <Info className="w-5 h-5 text-white" />;
      default:
        return null;
    }
  };

  const getBg = (type) => {
    switch (type) {
      case "success":
        return "bg-green-600";
      case "warning":
        return "bg-yellow-600";
      case "error":
        return "bg-red-600";
      case "info":
        return "bg-blue-600";
      default:
        return "bg-gray-700";
    }
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* Toast container */}
      <div className="fixed top-4 right-4 space-y-3 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-white animate-slideIn
              ${getBg(toast.type)}
            `}
          >
            {getIcon(toast.type)}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
