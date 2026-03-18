import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import HomePage from "./pages/HomePage";
import LocalDetailPage from "./pages/LocalDetailPage";
import DishDetailPage from "./pages/DishDetailPage";
import UserProfilePage from "./pages/UserProfilePage";
import NewLocalPage from "./pages/NewLocalPage";
import NewDishPage from "./pages/NewDishPage";

function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "28px 0",
      marginTop: 40,
      background: "var(--cream)",
    }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <span style={{ fontFamily: "var(--font-display)", color: "var(--amber)", fontStyle: "italic" }}>
          Rutas <span style={{ color: "var(--dark-brown)", fontStyle: "normal" }}>del Sabor</span>
        </span>
        <span style={{ fontSize: 13, color: "var(--muted)" }}>Taller Frontend React 2026</span>
      </div>
    </footer>
  );
}

function AppContent() {
  const [authModal, setAuthModal] = useState(null);

  return (
    <>
      <Navbar
        onLoginClick={() => setAuthModal("login")}
        onRegisterClick={() => setAuthModal("register")}
      />
      {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage onLoginClick={() => setAuthModal("login")} onRegisterClick={() => setAuthModal("register")} />} />
          <Route path="/local/:id" element={<LocalDetailPage />} />
          <Route path="/plato/:id" element={<DishDetailPage />} />
          <Route path="/usuario/:id" element={<UserProfilePage />} />
          <Route path="/nuevo-local" element={<NewLocalPage />} />
          <Route path="/nuevo-plato" element={<NewDishPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}