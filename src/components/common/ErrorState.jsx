import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorState({ error, onRetry }) {
  return (
    <section className="state-card error-state" role="alert">
      <div className="state-icon error-icon">
        <AlertTriangle size={28} />
      </div>

      <h3>Unable to load data</h3>
      <p>{error?.message || "An unexpected API error occurred."}</p>

      {onRetry && (
        <button type="button" className="primary-button" onClick={onRetry}>
          <RefreshCw size={18} />
          Retry request
        </button>
      )}
    </section>
  );
}