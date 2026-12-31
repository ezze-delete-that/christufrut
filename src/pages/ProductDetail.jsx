import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();

  if (loading) return <p>Cargando producto...</p>;
  if (error) return <p>Error: {error}</p>;

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Producto no encontrado</p>;

  return (
    <article className="detail">
      <Link to="/productos">← Volver</Link>
      <h1>{product.title}</h1>
      {product.thumbnail && (
        <img src={product.thumbnail} alt={product.title} />
      )}
      <p>{product.description}</p>
      <p>Precio: US$ {product.price}</p>
      <p>Stock: {product.stock}</p>
      <Link to={`/productos/${product.id}/editar`}>Editar</Link>
    </article>
  );
}