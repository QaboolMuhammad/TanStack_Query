import { ArrowLeft, SearchX } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <SearchX size={50} />
      <span>404 ERROR</span>
      <h2>Page not found</h2>
      <p>The page you requested does not exist.</p>

      <Link to="/" className="primary-button">
        <ArrowLeft size={18} />
        Return to dashboard
      </Link>
    </section>
  );
}