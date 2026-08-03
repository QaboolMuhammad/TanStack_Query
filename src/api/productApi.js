import axiosClient from "./axiosClient";

export async function getProducts(filters = {}) {
  const {
    page,
    limit,
    search,
    category,
    sortBy,
    order = "asc",
  } = filters;

  const params = {};

  if (page) params._page = page;
  if (limit) params._limit = limit;
  if (search?.trim()) params.q = search.trim();
  if (category && category !== "all") params.category = category;
  if (sortBy) params._sort = sortBy;
  if (sortBy) params._order = order;

  const response = await axiosClient.get("/products", { params });

  return {
    products: response.data,
    total: Number(response.headers["x-total-count"] || response.data.length),
  };
}

export async function getProductById(productId) {
  const response = await axiosClient.get(`/products/${productId}`);
  return response.data;
}

export async function createProduct(productData) {
  const response = await axiosClient.post("/products", productData);
  return response.data;
}

export async function updateProduct(productId, productData) {
  const response = await axiosClient.patch(
    `/products/${productId}`,
    productData,
  );

  return response.data;
}

export async function deleteProduct(productId) {
  await axiosClient.delete(`/products/${productId}`);
  return productId;
}