/** Case-insensitive substring match across common product fields. */
export function filterProductsByQuery(products, query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((product) => {
    const blob = [product.name, product.description, product.tag, product.category, product.price]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return blob.includes(q);
  });
}

export function suggestProducts(products, query, limit = 8) {
  return filterProductsByQuery(products, query).slice(0, limit);
}
