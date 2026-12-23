import { Outlet } from "react-router-dom";
import AuthSection from "../components/auth/AuthSection";

export default function AuthLayout() {
  return (
    <main className="auth-layout">
      <AuthSection />
      <Outlet />
    </main>
  );
}
