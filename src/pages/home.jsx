import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';

export default function Home() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Cargando resumen...</p>;
  if (error) return <p>Error: {error}</p>;

  const totalStock = products.reduce((total, p) => total + Number(p.stock || 0), 0);
  const lowStock = products.filter((p) => p.stock < 10).length;

  return (
    <>
      <h1>Christufrut</h1>
      <p>Gestión de productos y stock.</p>
      <div className="grid">
        <div className="card"><h2>Productos</h2><p className="stat">{products.length}</p></div>
        <div className="card"><h2>Unidades en stock</h2><p className="stat">{totalStock}</p></div>
        <div className="card"><h2>Con stock bajo</h2><p className="stat">{lowStock}</p></div>
      </div>
      <p><Link to="/productos">Ver productos</Link></p>
    </>
  );
}
