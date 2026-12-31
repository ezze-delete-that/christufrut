import ProductCard from '../components/productcard';
import { useProducts } from '../context/ProductsContext';
import { Link } from 'react-router-dom';
export default function Products() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <>
      <h1>Productos</h1>
      <p><Link to="/productos/nuevo">+ Nuevo producto</Link></p>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}