import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';

export default function ProductCard({ product }) {
  const { removeProduct } = useProducts();

  const handleDelete = async () => {
    if (!window.confirm(`¿Eliminar ${product.title}?`)) return;
    try {
      await removeProduct(product.id);
    } catch (err) {
      window.alert(err.message);
    }
  };

  return (
    <article className="card">
      {product.thumbnail && (
        <img src={product.thumbnail} alt={product.title} />
      )}
      <h2>{product.title}</h2>
      <p>US$ {product.price}</p>
      <p>Stock: {product.stock}</p>
      <Link to={`/productos/${product.id}`}>Ver detalle</Link>
      <p>
        <button onClick={handleDelete}>Eliminar</button>
      </p>
    </article>
  );
}
