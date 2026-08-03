import { useEffect } from "react";
import {
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

export default function Toast({
  message,
  type = "success",
  onClose,
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onClose();
    }, 3500);

    return () => {
      window.clearTimeout(timer);
    };
  }, [message, type, onClose]);

  const Icon =
    type === "success" ? CheckCircle2 : AlertCircle;

  return (
    <div
      className={`toast toast-${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <div className="toast-icon">
        <Icon size={21} />
      </div>

      <div className="toast-content">
        <strong>
          {type === "success" ? "Success" : "Request failed"}
        </strong>

        <span>{message}</span>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
      >
        <X size={18} />
      </button>
    </div>
  );
}