import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import LocalCard from "../components/LocalCard";
import DishCard from "../components/DishCard";

export default function UserProfilePage() {
  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("locales");

  useEffect(() => {
    api.getUser(id)
      .then((data) => setUserData(data.item || data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-spinner"><div className="spinner" /></div>;
  if (!userData) return <div className="container" style={{ padding: "40px 24px" }}><p>Usuario no encontrado.</p></div>;

  const locals = userData.locals || [];
  const dishes = userData.dishes || [];

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 60 }}>
      <div style={{ marginBottom: 40 }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%", background: "var(--amber)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28, color: "white", marginBottom: 16, fontFamily: "var(--font-display)"
        }}>
          {(userData.name || userData.username || "U")[0].toUpperCase()}
        </div>
        <h1 className="page-title">{userData.name || userData.username}</h1>
        <p style={{ color: "var(--muted)", marginTop: 6 }}>@{userData.username}</p>
        <div style={{ display: "flex", gap: 24, marginTop: 16 }}>
          <span style={{ fontSize: 14, color: "var(--muted)" }}>
            <strong style={{ color: "var(--dark-brown)" }}>{locals.length}</strong> locales
          </span>
          <span style={{ fontSize: 14, color: "var(--muted)" }}>
            <strong style={{ color: "var(--dark-brown)" }}>{dishes.length}</strong> platos
          </span>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === "locales" ? "active" : ""}`} onClick={() => setTab("locales")}>
          🍽️ Locales ({locals.length})
        </button>
        <button className={`tab-btn ${tab === "platos" ? "active" : ""}`} onClick={() => setTab("platos")}>
          🥘 Platos ({dishes.length})
        </button>
      </div>

      {tab === "locales" ? (
        locals.length === 0 ? (
          <div className="empty-state"><div className="empty-state-icon">🍽️</div><p>Sin locales publicados</p></div>
        ) : (
          <div className="grid-cards">
            {locals.map((l) => <LocalCard key={l.id} local={l} />)}
          </div>
        )
      ) : (
        dishes.length === 0 ? (
          <div className="empty-state"><div className="empty-state-icon">🥘</div><p>Sin platos publicados</p></div>
        ) : (
          <div className="grid-cards">
            {dishes.map((d) => <DishCard key={d.id} dish={d} />)}
          </div>
        )
      )}
    </div>
  );
}
