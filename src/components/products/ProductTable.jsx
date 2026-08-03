import ProductRow from "./ProductRow";

export default function ProductTable({
  products,
  onEdit,
  onDelete,
  deletingProductId,
}) {
  return (
    <div className="product-table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Availability</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              onEdit={onEdit}
              onDelete={onDelete}
              isDeleting={
                String(deletingProductId) ===
                String(product.id)
              }
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}