import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Stars from "../components/Stars";
import ReviewSection from "../components/ReviewSection";

const typeLabels = {
  RESTAURANTE: "Restaurante", CAFETERIA: "Cafetería", BAR: "Bar",
  FOOD_TRUCK: "Food Truck", OTROS: "Otros",
};
const priceLabels = { ECONOMICO: "Económico ($)", MEDIO: "Medio ($$)", ALTO: "Alto ($$$)" };

export default function LocalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [local, setLocal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getLocal(id)
      .then((data) => setLocal(data.item || data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;
  if (!local) return <div className="container" style={{ padding: "40px 24px" }}><p>Local no encontrado.</p></div>;

  const avgRating = local.reviews?.length
    ? (local.reviews.reduce((s, r) => s + r.rating, 0) / local.reviews.length).toFixed(1)
    : null;

  const handleReviewAdded = (review) => {
    setLocal((l) => ({ ...l, reviews: [...(l.reviews || []), review] }));
  };

  return (
    <>
      <div className="detail-hero">
        {local.photos?.[0]
          ? <img src={local.photos[0]} alt={local.name} />
          : "🍽️"}
      </div>

      <div className="container detail-content">
        <button className="btn-ghost" onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>
          ← Volver
        </button>

        <div className="detail-grid">
          <div>
            <div style={{ marginBottom: 24 }}>
              <h1 className="page-title">{local.name}</h1>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12, alignItems: "center" }}>
                {local.type && <span className="badge badge-muted">{typeLabels[local.type] || local.type}</span>}
                {local.priceRange && <span className="badge badge-amber">{priceLabels[local.priceRange] || local.priceRange}</span>}
                {avgRating && (
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Stars value={Math.round(avgRating)} size={16} />
                    <span style={{ fontSize: 14, color: "var(--muted)" }}>{avgRating} ({local.reviews.length} reseñas)</span>
                  </div>
                )}
              </div>
              {local.creator && (
                <p style={{ marginTop: 10, fontSize: 14, color: "var(--muted)" }}>
                  Publicado por{" "}
                  <Link to={`/usuario/${local.creator.id}`} style={{ color: "var(--amber)" }}>
                    {local.creator.name || local.creator.username}
                  </Link>
                </p>
              )}
            </div>

            {local.description && (
              <div className="info-block">
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--dark-brown)" }}>{local.description}</p>
              </div>
            )}

            <ReviewSection
              type="local"
              id={id}
              reviews={local.reviews || []}
              onAdded={handleReviewAdded}
            />
          </div>

          <div>
            <div className="info-block">
              <p className="info-block-title">Información</p>
              {local.address && (
                <div className="info-row">
                  <span className="info-row-icon">📍</span>
                  <span>{local.address}</span>
                </div>
              )}
              {local.city && (
                <div className="info-row">
                  <span className="info-row-icon">🏙️</span>
                  <span>{local.city}{local.zone ? ` — ${local.zone}` : ""}</span>
                </div>
              )}
              {local.hours && (
                <div className="info-row">
                  <span className="info-row-icon">🕐</span>
                  <span>{local.hours}</span>
                </div>
              )}
              {local.priceRange && (
                <div className="info-row">
                  <span className="info-row-icon">💰</span>
                  <span>{priceLabels[local.priceRange]}</span>
                </div>
              )}
            </div>

            {local.photos && local.photos.length > 1 && (
              <div className="info-block">
                <p className="info-block-title">Fotos</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {local.photos.slice(1).map((p, i) => (
                    <img key={i} src={p} alt="" style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 4 }} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}