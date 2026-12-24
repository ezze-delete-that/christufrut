export default function ProductCard({ product }) {
  return (
    <article className="card">
      {product.thumbnail && (
        <img src={product.thumbnail} alt={product.title} />
      )}
      <h2>{product.title}</h2>
      <p>US$ {product.price}</p>
      <p>Stock: {product.stock}</p>
    </article>
  );
}