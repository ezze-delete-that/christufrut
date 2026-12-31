import { createContext, useContext, useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';

const ProductsContext = createContext();
const STORAGE_KEY = 'products';

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function ProductsProvider({ children }) {
  const [saved] = useState(loadSaved);
  const [products, setProducts] = useState(saved ?? []);
  const [loading, setLoading] = useState(!saved);
  const [error, setError] = useState(null);

  // Consulta la API solo si no hay datos guardados
  useEffect(() => {
    if (saved) return;
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [saved]);

  // Guarda cada cambio
  useEffect(() => {
    if (!loading && !error) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }
  }, [products, loading, error]);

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

  const removeProduct = async (id) => {
    const current = products.find((p) => p.id === id);
    if (!current.local) await deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductsContext.Provider
      value={{ products, addProduct, editProduct, removeProduct, loading, error }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export const useProducts = () => useContext(ProductsContext);
