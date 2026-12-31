import { createContext, useContext, useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct } from '../services/api';
const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
const addProduct = async (product) => {
  const created = await createProduct(product);
  setProducts((prev) => [{ ...created, id: Date.now(), local: true }, ...prev]);
};

const editProduct = async (id, changes) => {
  const current = products.find((p) => p.id === id);
  // Los productos creados en la app no existen en la API
  if (!current.local) await updateProduct(id, changes);
  setProducts((prev) =>
    prev.map((p) => (p.id === id ? { ...p, ...changes } : p))
  );
};
  return (
    <ProductsContext.Provider value={{ products, setProducts, addProduct, editProduct, loading, error }}>
      {children}
    </ProductsContext.Provider>
  );
}

export const useProducts = () => useContext(ProductsContext);