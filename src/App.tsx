import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Products from './pages/Products';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import DeliveryPage from './pages/DeliveryPage';
import ProductDetails from './pages/ProductDetails';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Auth pages (no layout) */}
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Register />} />
            {/* Admin (no public layout) */}
            <Route path="/admin" element={<AdminDashboard />} />
            {/* Main site */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="produtos" element={<Products />} />
              <Route path="produto/:id" element={<ProductDetails />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="entrega" element={<DeliveryPage />} />
            </Route>
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
