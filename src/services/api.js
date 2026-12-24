const URL = 'https://dummyjson.com/products/category/groceries';

export async function getProducts() {
  const response = await fetch(URL);
  if (!response.ok) throw new Error('No se pudieron cargar los productos');
  const data = await response.json();
  return data.products;
}