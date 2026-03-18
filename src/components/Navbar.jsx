import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ onLoginClick, onRegisterClick }) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          Rutas <span>del Sabor</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={isActive("/")}>Explorar</Link>
          {isAuthenticated && (
            <>
              <Link to="/nuevo-local" className={isActive("/nuevo-local")}>Crear Local</Link>
              <Link to="/nuevo-plato" className={isActive("/nuevo-plato")}>Crear Plato</Link>
              <Link to={`/usuario/${user?.id}`} className="nav-link">Mi Perfil</Link>
              <button className="nav-btn nav-btn-outline" onClick={() => { logout(); navigate("/"); }}>
                Salir
              </button>
            </>
          )}
          {!isAuthenticated && (
            <>
              <button className="nav-btn nav-btn-outline" onClick={onLoginClick}>Ingresar</button>
              <button className="nav-btn nav-btn-filled" onClick={onRegisterClick}>Registrarse</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
