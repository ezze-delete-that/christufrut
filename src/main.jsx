import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { ProductsProvider } from './context/ProductsContext';
createRoot(document.getElementById('root')).render(
<BrowserRouter>
  <ProductsProvider>
    <App />
  </ProductsProvider>
</BrowserRouter>
);
