import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function NewLocalPage() {
  const { token, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", type: "restaurante", priceRange: "medio",
    city: "", zone: "", address: "", hours: "", photos: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isAuthenticated) {
    return (
      <div className="container" style={{ padding: "60px 24px", textAlign: "center" }}>
        <p>Debes iniciar sesión para publicar un local.</p>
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
        photos: form.photos ? form.photos.split(",").map((s) => s.trim()).filter(Boolean) : [],
      };
      const res = await api.createLocal(payload, token);
      if (res.item?.id || res.id) {
        navigate(`/local/${res.item?.id || res.id}`);
      } else {
        setError(res.message || res.error || "Error al crear el local");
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
      <h1 className="page-title" style={{ marginBottom: 32 }}>Nuevo local</h1>
      <form onSubmit={submit}>
        <div className="form-group">
          <label className="form-label">Nombre *</label>
          <input className="form-input" name="name" value={form.name} onChange={handle} required placeholder="Nombre del local" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Tipo *</label>
            <select className="form-select" name="type" value={form.type} onChange={handle}>
              <option value="restaurante">Restaurante</option>
              <option value="cafeteria">Cafetería</option>
              <option value="bar">Bar</option>
              <option value="food_truck">Food Truck</option>
              <option value="otros">Otros</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Precio *</label>
            <select className="form-select" name="priceRange" value={form.priceRange} onChange={handle}>
              <option value="economico">Económico</option>
              <option value="medio">Medio</option>
              <option value="alto">Alto</option>
            </select>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Ciudad *</label>
            <input className="form-input" name="city" value={form.city} onChange={handle} required placeholder="Montevideo" />
          </div>
          <div className="form-group">
            <label className="form-label">Zona</label>
            <input className="form-input" name="zone" value={form.zone} onChange={handle} placeholder="Centro" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Dirección</label>
          <input className="form-input" name="address" value={form.address} onChange={handle} placeholder="Av. 18 de Julio 1234" />
        </div>
        <div className="form-group">
          <label className="form-label">Horarios</label>
          <input className="form-input" name="hours" value={form.hours} onChange={handle} placeholder="08:00 - 22:00" />
        </div>
        <div className="form-group">
          <label className="form-label">Descripción</label>
          <textarea className="form-textarea" name="description" value={form.description} onChange={handle} placeholder="Descripción del local..." />
        </div>
        <div className="form-group">
          <label className="form-label">Fotos (URLs separadas por coma)</label>
          <input className="form-input" name="photos" value={form.photos} onChange={handle} placeholder="https://..." />
        </div>
        {error && <p className="error-msg">{error}</p>}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 8 }}>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Publicando..." : "Publicar local"}
          </button>
        </div>
      </form>
    </div>
  );
}
