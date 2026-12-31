import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductsContext';

export default function NewProduct() {
  const { addProduct, loading } = useProducts();
  const navigate = useNavigate();

  if (loading) return <p>Cargando...</p>;

  const handleSubmit = async (product) => {
    await addProduct(product);
    navigate('/productos');
  };

  return (
    <>
      <h1>Nuevo producto</h1>
      <ProductForm onSubmit={handleSubmit} />
    </>
  );
}