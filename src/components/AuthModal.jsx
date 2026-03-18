import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function AuthModal({ mode, onClose }) {
  const [form, setForm] = useState({ username: "", name: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const isLogin = mode === "login";

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = isLogin
        ? await api.login({ username: form.username, password: form.password })
        : await api.register({ username: form.username, name: form.name, password: form.password });

      if (res.token) {
        login(res.user || { id: res.id, username: form.username, name: form.name || form.username }, res.token);
        onClose();
      } else {
        setError(res.message || res.error || "Error al procesar la solicitud");
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2 className="modal-title">{isLogin ? "Iniciar sesión" : "Crear cuenta"}</h2>
        <form onSubmit={submit}>
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input className="form-input" name="name" value={form.name} onChange={handle} placeholder="Tu nombre" />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Usuario</label>
            <input className="form-input" name="username" value={form.username} onChange={handle} placeholder="Usuario" required />
          </div>
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input className="form-input" type="password" name="password" value={form.password} onChange={handle} placeholder="••••••••" required />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 8 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "..." : isLogin ? "Ingresar" : "Registrarse"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
