import { useState } from "react";
import Stars from "./Stars";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function ReviewSection({ type, id, reviews = [], onAdded }) {
  const { isAuthenticated, token } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return setError("Selecciona una puntuación");
    setLoading(true);
    setError("");
    try {
      const fn = type === "local" ? api.reviewLocal : api.reviewDish;
      const res = await fn(id, { rating, comment: comment || undefined }, token);
      if (res.item || res.id || res.rating) {
        setRating(0);
        setComment("");
        onAdded && onAdded(res.item || res);
      } else {
        setError(res.message || "Error al enviar reseña");
      }
    } catch {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="info-block">
      <h3 className="section-title" style={{ marginBottom: 0 }}>Reseñas</h3>
      {reviews.length === 0 && (
        <p style={{ color: "var(--muted)", fontSize: 14, margin: "16px 0" }}>Sin reseñas aún.</p>
      )}
      <div style={{ marginTop: 16 }}>
        {reviews.map((r, i) => (
          <div className="review-item" key={r.id || i}>
            <div className="review-header">
              <span className="review-author">{r.user?.name || r.user?.username || "Usuario"}</span>
              <Stars value={r.rating} size={14} />
            </div>
            {r.comment && <p className="review-comment">{r.comment}</p>}
          </div>
        ))}
      </div>
      {isAuthenticated ? (
        <>
          <div className="divider" style={{ margin: "20px 0" }} />
          <h4 style={{ fontFamily: "var(--font-display)", color: "var(--dark-brown)", marginBottom: 14 }}>
            Dejar una reseña
          </h4>
          <form onSubmit={submit}>
            <div className="form-group">
              <label className="form-label">Puntuación *</label>
              <Stars value={rating} onChange={setRating} size={24} />
            </div>
            <div className="form-group">
              <label className="form-label">Comentario (opcional)</label>
              <textarea
                className="form-textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="¿Qué te pareció?"
                rows={3}
              />
            </div>
            {error && <p className="error-msg">{error}</p>}
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Enviando..." : "Publicar reseña"}
            </button>
          </form>
        </>
      ) : (
        <p style={{ marginTop: 16, fontSize: 14, color: "var(--muted)" }}>
          Inicia sesión para dejar una reseña.
        </p>
      )}
    </div>
  );
}
