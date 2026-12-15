import { Link, Route, Routes, useLocation } from 'react-router-dom'

// Layouts
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";


// App Pages
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Bag from './pages/Bag.jsx'
import Checkout from './pages/Checkout.jsx'
import NotFound from "./pages/NotFound";

// Components
import ScrollToTop from './components/ScrollToTop.jsx';



// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";


import app from "./firebase/firebaseConfig";
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';



export default function App() {
  const { pathname } = useLocation()
  // The Checkout frame in Figma has no header, only a back arrow.
  const showHeader = !pathname.startsWith('/checkout')
  const isAuthPage = pathname === '/login' || pathname === '/register'

    // console.log("Firebase initialized:", app);


  return (
    <div className="app surface-page">
      <div className="shell">
        <main className={isAuthPage ? 'main main--auth' : 'main'}>
          <ScrollToTop />
          <Routes>
            {/* Main Application Layout */}
            <Route element={<MainLayout />}>
              <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/bag" element={<Bag />} />
                <Route path="/checkout" element={<Checkout />} />
              </Route>
            </Route>

            {/* Authentication Layout */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
