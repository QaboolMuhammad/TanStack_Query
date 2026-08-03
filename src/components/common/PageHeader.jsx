export default function PageHeader({
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <section className="page-header">
      <div>
        {eyebrow && <span className="page-eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>

      {action && <div className="page-header-action">{action}</div>}
    </section>
  );
}