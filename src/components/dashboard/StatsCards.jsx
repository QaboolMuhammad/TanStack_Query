import {
  BadgeDollarSign,
  Boxes,
  Layers3,
  Package,
  PackageX,
  Star,
} from "lucide-react";
import { formatCurrency } from "../../utils/productHelpers";

export default function StatsCards({ products }) {
  const totalProducts = products.length;

  const inventoryValue = products.reduce(
    (total, product) =>
      total + Number(product.price) * Number(product.stock),
    0,
  );

  const lowStockProducts = products.filter(
    (product) =>
      Number(product.stock) > 0 &&
      Number(product.stock) <= 10,
  ).length;

  const outOfStockProducts = products.filter(
    (product) => Number(product.stock) === 0,
  ).length;

  const averageRating =
    totalProducts === 0
      ? 0
      : products.reduce(
          (total, product) =>
            total + Number(product.rating),
          0,
        ) / totalProducts;

  const categoryCount = new Set(
    products.map((product) => product.category),
  ).size;

  const stats = [
    {
      label: "Total products",
      value: totalProducts,
      help: "Products stored in the API",
      icon: Package,
      className: "stat-indigo",
    },
    {
      label: "Inventory value",
      value: formatCurrency(inventoryValue),
      help: "Price multiplied by stock",
      icon: BadgeDollarSign,
      className: "stat-cyan",
    },
    {
      label: "Low stock",
      value: lowStockProducts,
      help: "Between 1 and 10 units",
      icon: Boxes,
      className: "stat-orange",
    },
    {
      label: "Out of stock",
      value: outOfStockProducts,
      help: "Products with zero units",
      icon: PackageX,
      className: "stat-red",
    },
    {
      label: "Average rating",
      value: averageRating.toFixed(1),
      help: "Average customer score",
      icon: Star,
      className: "stat-purple",
    },
    {
      label: "Categories",
      value: categoryCount,
      help: "Unique product categories",
      icon: Layers3,
      className: "stat-green",
    },
  ];

  return (
    <section
      className="stats-grid"
      aria-label="Product statistics"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            className={`stat-card ${stat.className}`}
            key={stat.label}
          >
            <div className="stat-card-top">
              <div className="stat-icon">
                <Icon size={22} />
              </div>

              <span>LIVE DATA</span>
            </div>

            <strong>{stat.value}</strong>
            <h3>{stat.label}</h3>
            <p>{stat.help}</p>
          </article>
        );
      })}
    </section>
  );
}