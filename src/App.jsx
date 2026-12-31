import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/products';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';
import NewProduct from './pages/NewProduct';
import EditProduct from './pages/EditProduct';


export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Products />} />
          <Route path="/productos/:id" element={<ProductDetail />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="*" element={<p>Página no encontrada</p>} />
          <Route path="/productos/nuevo" element={<NewProduct />} />
          <Route path="/productos/:id/editar" element={<EditProduct />} />
        </Routes>
      </main>
    </>
  );
}