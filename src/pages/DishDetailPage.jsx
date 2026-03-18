import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Stars from "../components/Stars";
import ReviewSection from "../components/ReviewSection";

const categoryLabels = {
  ENTRADA: "Entrada", PRINCIPAL: "Principal", POSTRE: "Postre", BEBIDA: "Bebida", OTROS: "Otros",
};

export default function DishDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dish, setDish] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDish(id)
      .then((data) => setDish(data.item || data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;
  if (!dish) return <div className="container" style={{ padding: "40px 24px" }}><p>Plato no encontrado.</p></div>;

  const avgRating = dish.reviews?.length
    ? (dish.reviews.reduce((s, r) => s + r.rating, 0) / dish.reviews.length).toFixed(1)
    : null;

  const handleReviewAdded = (review) => {
    setDish((d) => ({ ...d, reviews: [...(d.reviews || []), review] }));
  };

  return (
    <>
      <div className="detail-hero">
        {dish.photo ? <img src={dish.photo} alt={dish.name} /> : "🥘"}
      </div>

      <div className="container detail-content">
        <button className="btn-ghost" onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>
          ← Volver
        </button>

        <div className="detail-grid">
          <div>
            <div style={{ marginBottom: 24 }}>
              <h1 className="page-title">{dish.name}</h1>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, alignItems: "center" }}>
                {dish.category && <span className="badge badge-amber">{categoryLabels[dish.category] || dish.category}</span>}
                {dish.price && <span style={{ fontSize: 16, fontWeight: 700, color: "var(--amber)" }}>${dish.price}</span>}
                {avgRating && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Stars value={Math.round(avgRating)} size={16} />
                    <span style={{ fontSize: 14, color: "var(--muted)" }}>{avgRating} ({dish.reviews.length} reseñas)</span>
                  </div>
                )}
              </div>
              {dish.creator && (
                <p style={{ marginTop: 10, fontSize: 14, color: "var(--muted)" }}>
                  Publicado por{" "}
                  <Link to={`/usuario/${dish.creator.id}`} style={{ color: "var(--amber)" }}>
                    {dish.creator.name || dish.creator.username}
                  </Link>
                </p>
              )}
            </div>

            {dish.description && (
              <div className="info-block">
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--dark-brown)" }}>{dish.description}</p>
              </div>
            )}

            <ReviewSection
              type="dish"
              id={id}
              reviews={dish.reviews || []}
              onAdded={handleReviewAdded}
            />
          </div>

          <div>
            <div className="info-block">
              <p className="info-block-title">Información</p>
              {dish.city && (
                <div className="info-row">
                  <span className="info-row-icon">📍</span>
                  <span>{dish.city}{dish.zone ? ` — ${dish.zone}` : ""}</span>
                </div>
              )}
              {dish.local && (
                <div className="info-row">
                  <span className="info-row-icon">🏠</span>
                  <Link to={`/local/${dish.local.id}`} style={{ color: "var(--amber)" }}>
                    {dish.local.name}
                  </Link>
                </div>
              )}
              {dish.createdAt && (
                <div className="info-row">
                  <span className="info-row-icon">📅</span>
                  <span>{new Date(dish.createdAt).toLocaleDateString("es-UY")}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}