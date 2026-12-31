const URL = 'https://dummyjson.com/products/category/groceries';

export async function getProducts() {
  const response = await fetch(URL);
  if (!response.ok) throw new Error('No se pudieron cargar los productos');
  const data = await response.json();
  return data.products;
}
export async function createProduct(product) {
  const response = await fetch('https://dummyjson.com/products/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!response.ok) throw new Error('No se pudo crear el producto');
  return response.json();
}
export async function updateProduct(id, changes) {
  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });
  if (!response.ok) throw new Error('No se pudo modificar el producto');
  return response.json();
}
export async function deleteProduct(id) {
  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('No se pudo eliminar el producto');
  return response.json();
}
