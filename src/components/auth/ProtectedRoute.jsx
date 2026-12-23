import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import HomeSkeleton from "../skeleton/HomeSkeleton.jsx";
import ProductDetailSkeleton from "../skeleton/ProductDetailSkeleton.jsx";
import Loading from "../skeleton/Loading.jsx";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();

  if (loading) {
    if (pathname === "/") return <HomeSkeleton />;
    if (pathname.startsWith("/products/")) return <ProductDetailSkeleton />;
    return <Loading />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}