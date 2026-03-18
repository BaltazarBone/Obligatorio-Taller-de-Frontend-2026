import { useNavigate } from "react-router-dom";
import Stars from "./Stars";

const typeLabels = {
  RESTAURANTE: "Restaurante", CAFETERIA: "Cafetería", BAR: "Bar",
  FOOD_TRUCK: "Food Truck", OTROS: "Otros",
};
const priceLabels = { ECONOMICO: "$", MEDIO: "$$", ALTO: "$$$" };
const priceBadge = { ECONOMICO: "badge-sage", MEDIO: "badge-amber", ALTO: "badge-terracotta" };

export default function LocalCard({ local }) {
  const navigate = useNavigate();
  const avgRating = local.reviews?.length
    ? (local.reviews.reduce((s, r) => s + r.rating, 0) / local.reviews.length).toFixed(1)
    : null;

  return (
    <div className="item-card" onClick={() => navigate(`/local/${local.id}`)}>
      <div className="item-card-img">
        {local.photos?.[0]
          ? <img src={local.photos[0]} alt={local.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : "🍽️"}
      </div>
      <div className="item-card-body">
        <h3 className="item-card-title">{local.name}</h3>
        <div className="item-card-meta">
          <span className="badge badge-muted">{typeLabels[local.type] || local.type}</span>
          {local.priceRange && (
            <span className={`badge ${priceBadge[local.priceRange] || "badge-muted"}`}>
              {priceLabels[local.priceRange] || local.priceRange}
            </span>
          )}
          {local.city && <span style={{ fontSize: 12, color: "var(--muted)" }}>📍 {local.city}{local.zone ? `, ${local.zone}` : ""}</span>}
        </div>
        <div className="item-card-footer">
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Stars value={Math.round(avgRating || 0)} size={13} />
            {avgRating && <span style={{ fontSize: 12, color: "var(--muted)" }}>{avgRating} ({local.reviews.length})</span>}
          </div>
          {local.creator && (
            <span className="item-card-author">
              por{" "}
              <a href="#" onClick={(e) => { e.stopPropagation(); navigate(`/usuario/${local.creator.id}`); }}>
                {local.creator.name || local.creator.username}
              </a>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}