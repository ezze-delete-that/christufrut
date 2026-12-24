
import { useProducts } from '../context/ProductsContext';

export default function Products() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <h1>Productos</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.title} - US$ {p.price}</li>
        ))}
      </ul>
    </>
  );
}