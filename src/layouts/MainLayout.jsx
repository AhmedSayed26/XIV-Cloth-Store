import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ScrollToTop from './../components/ScrollToTop';
import "../styles/components.css";
import "../styles/ui.css";

export default function MainLayout() {
  return (
    <div className="app surface-page">
      <div className="shell">
        <Header />
          <main className="main">
            <ScrollToTop />
            <Outlet />
          </main>
        <Footer />
      </div>
    </div>
  );
}
