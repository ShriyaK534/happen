
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { EventPlansProvider } from "./context/EventPlansContext";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import ScrollProgressBar from "./components/common/ScrollProgressBar";
import AppRoutes from "./routes/AppRoutes";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <AuthProvider>
      <EventPlansProvider>
        <CartProvider>
          <div className="app-shell">
            <ScrollToTop />
            <ScrollProgressBar />
            <Navbar />

            <main key={pathname} className="page-enter">
              <AppRoutes />
            </main>

            <Footer />
          </div>
        </CartProvider>
      </EventPlansProvider>
    </AuthProvider>
  );
}
