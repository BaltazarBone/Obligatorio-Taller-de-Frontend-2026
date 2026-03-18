import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function NewDishPage() {
  const { token, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", category: "principal", localId: "",
    city: "", zone: "", price: "", description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: "60px 24px", textAlign: "center" }}>
        <p>Debes iniciar sesión para publicar un plato.</p>
      </div>
    );
  }

  const handle = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        ...form,
        localId: form.localId ? Number(form.localId) : undefined,
        price: form.price ? Number(form.price) : undefined,
      };
      const res = await api.createDish(payload, token);
      if (res.item?.id || res.id) {
        navigate(`/plato/${res.item?.id || res.id}`);
      } else {
        setError("Los campos nombre, categoría, local y ciudad son obligatorios.");
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 60, maxWidth: 640 }}>
      <button className="btn-ghost" onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>← Volver</button>
      <h1 className="page-title" style={{ marginBottom: 32 }}>Nuevo plato</h1>
      <form onSubmit={submit}>
        <div className="form-group">
          <label className="form-label">Nombre *</label>
          <input className="form-input" name="name" value={form.name} onChange={handle} required placeholder="Nombre del plato" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Categoría *</label>
            <select className="form-select" name="category" value={form.category} onChange={handle}>
              <option value="entrada">Entrada</option>
              <option value="principal">Principal</option>
              <option value="postre">Postre</option>
              <option value="bebida">Bebida</option>
              <option value="otros">Otros</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">ID del Local</label>
            <input className="form-input" type="number" name="localId" value={form.localId} onChange={handle} placeholder="Ej: 2" />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Ciudad</label>
            <input className="form-input" name="city" value={form.city} onChange={handle} placeholder="Montevideo" />
          </div>
          <div className="form-group">
            <label className="form-label">Precio ($ UYU)</label>
            <input className="form-input" type="number" name="price" value={form.price} onChange={handle} placeholder="890" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Descripción</label>
          <textarea className="form-textarea" name="description" value={form.description} onChange={handle} placeholder="Descripción del plato..." />
        </div>
        {error && <p className="error-msg">{error}</p>}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 8 }}>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Publicando..." : "Publicar plato"}
          </button>
        </div>
      </form>
    </div>
  );
}
