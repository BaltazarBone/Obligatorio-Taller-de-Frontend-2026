import { useNavigate } from "react-router-dom";
import Stars from "./Stars";

const categoryLabels = {
  ENTRADA: "Entrada", PRINCIPAL: "Principal", POSTRE: "Postre",
  BEBIDA: "Bebida", OTROS: "Otros",
};
const categoryBadge = {
  ENTRADA: "badge-sage", PRINCIPAL: "badge-amber", POSTRE: "badge-terracotta",
  BEBIDA: "badge-muted", OTROS: "badge-muted",
};

export default function DishCard({ dish }) {
  const navigate = useNavigate();
  const avgRating = dish.reviews?.length
    ? (dish.reviews.reduce((s, r) => s + r.rating, 0) / dish.reviews.length).toFixed(1)
    : null;

  return (
    <div className="item-card" onClick={() => navigate(`/plato/${dish.id}`)}>
      <div className="item-card-img">
        {dish.photo
          ? <img src={dish.photo} alt={dish.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : "🥘"}
      </div>
      <div className="item-card-body">
        <h3 className="item-card-title">{dish.name}</h3>
        <div className="item-card-meta">
          <span className={`badge ${categoryBadge[dish.category] || "badge-muted"}`}>
            {categoryLabels[dish.category] || dish.category}
          </span>
          {dish.price && <span style={{ fontSize: 13, fontWeight: 600, color: "var(--amber)" }}>${dish.price}</span>}
          {dish.city && <span style={{ fontSize: 12, color: "var(--muted)" }}>📍 {dish.city}</span>}
        </div>
        {dish.description && (
          <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8, lineHeight: 1.5 }}>
            {dish.description.length > 80 ? dish.description.slice(0, 80) + "…" : dish.description}
          </p>
        )}
        <div className="item-card-footer">
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Stars value={Math.round(avgRating || 0)} size={13} />
            {avgRating && <span style={{ fontSize: 12, color: "var(--muted)" }}>{avgRating} ({dish.reviews.length})</span>}
          </div>
          {dish.creator && (
            <span className="item-card-author">
              por{" "}
              <a href="#" onClick={(e) => { e.stopPropagation(); navigate(`/usuario/${dish.creator.id}`); }}>
                {dish.creator.name || dish.creator.username}
              </a>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}