import { PackageOpen } from "lucide-react";

export default function EmptyState({
  title = "No products found",
  message = "Products added to the API will appear here.",
}) {
  return (
    <section className="state-card empty-state">
      <div className="state-icon">
        <PackageOpen size={30} />
      </div>

      <h3>{title}</h3>
      <p>{message}</p>
    </section>
  );
}