import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import ContactForm from '../components/ContactForm';
import Cart from '../pages/Cart';
import Login from '../pages/Signin';
import NewArrivals from '../pages/NewArrivals';
import WishList from '../pages/WishList';
import CollectionPage from '../pages/CollectionPage';
import ProductDetail from '../pages/ProductDetail';
import ProductCardPage from '../components/ProductCardPage';
import NotFound from '../pages/NotFound';
import ToyStoreAdminPanel from '../adminpannel/ToyStoreAdminPanel';
import RequireAdmin from '../components/RequireAdmin';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<ContactForm />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<Login />} />
      <Route path="/new-arrivals" element={<NewArrivals />} />
      <Route path="/wishlist" element={<WishList />} />
      <Route path="/product/:productId" element={<ProductDetail />} />
      <Route path="/search" element={<ProductCardPage />} />
      <Route path="/toys/*" element={<CollectionPage />} />
      <Route path="/diapers/*" element={<CollectionPage />} />
      <Route
        path="/adminpannel"
        element={
          <RequireAdmin>
            <ToyStoreAdminPanel />
          </RequireAdmin>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}