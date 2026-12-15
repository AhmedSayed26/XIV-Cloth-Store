import { Outlet } from "react-router-dom";
import AuthSection from "../components/auth/AuthSection";
import "../styles/auth.css";

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <AuthSection />
      <Outlet />
    </div>
  );
}
