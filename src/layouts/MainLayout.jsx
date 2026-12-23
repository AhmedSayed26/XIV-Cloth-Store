import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

export default function MainLayout() {
  return (
    <>
      <div className="shell">
        <Header />
        <main className="main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}
