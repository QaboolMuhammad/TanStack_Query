export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value || 0));
}

export function getStockStatus(stock) {
  if (stock <= 0) {
    return {
      label: "Out of stock",
      className: "status-danger",
    };
  }

  if (stock <= 10) {
    return {
      label: "Low stock",
      className: "status-warning",
    };
  }

  return {
    label: "In stock",
    className: "status-success",
  };
}