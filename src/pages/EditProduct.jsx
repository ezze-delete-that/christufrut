import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductsContext';

export default function EditProduct() {
  const { id } = useParams();
  const { products, editProduct, loading, error } = useProducts();
  const navigate = useNavigate();

  if (loading) return <p>Cargando producto...</p>;
  if (error) return <p>Error: {error}</p>;

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Producto no encontrado</p>;

  const handleSubmit = async (changes) => {
    await editProduct(product.id, changes);
    navigate(`/productos/${product.id}`);
  };

  return (
    <>
      <h1>Editar producto</h1>
      <ProductForm
        initialValues={{
          title: product.title,
          price: product.price,
          stock: product.stock,
          description: product.description,
        }}
        onSubmit={handleSubmit}
      />
    </>
  );
}