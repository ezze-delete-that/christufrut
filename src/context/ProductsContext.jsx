import { createContext, useContext, useEffect, useState } from 'react';
import { getProducts, createProduct } from '../services/api';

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
    // La API simula el alta y puede repetir el id, así que generamos uno propio
    setProducts((prev) => [{ ...created, id: Date.now() }, ...prev]);
  };
  return (
    <ProductsContext.Provider value={{ products, setProducts, addProduct, loading, error }}>
      {children}
    </ProductsContext.Provider>
  );
}

export const useProducts = () => useContext(ProductsContext);