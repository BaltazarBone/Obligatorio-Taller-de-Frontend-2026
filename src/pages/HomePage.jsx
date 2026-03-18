import { useState, useEffect, useCallback } from "react";
import LocalCard from "../components/LocalCard";
import DishCard from "../components/DishCard";
import api from "../services/api";
import useDebounce from "../hooks/useDebounce";
import { useAuth } from "../context/AuthContext";

function LocalsTab() {
  const [locals, setLocals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ type: "", priceRange: "", rating: "", city: "", zone: "" });
  const debouncedSearch = useDebounce(search);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...(debouncedSearch ? { q: debouncedSearch } : {}), ...filters };
      const data = await api.getLocals(params);
      setLocals(data.items || []);
    } catch { setLocals([]); }
    finally { setLoading(false); }
  }, [debouncedSearch, filters]);

  useEffect(() => { load(); }, [load]);

  const setFilter = (k, v) => setFilters((f) => ({ ...f, [k]: v }));

  return (
    <>
      <div className="filter-bar">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Buscar locales..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={filters.type} onChange={(e) => setFilter("type", e.target.value)}>
          <option value="">Tipo</option>
          <option value="restaurante">Restaurante</option>
          <option value="cafeteria">Cafetería</option>
          <option value="bar">Bar</option>
          <option value="food_truck">Food Truck</option>
          <option value="otros">Otros</option>
        </select>
        <select className="filter-select" value={filters.priceRange} onChange={(e) => setFilter("priceRange", e.target.value)}>
          <option value="">Precio</option>
          <option value="economico">Económico</option>
          <option value="medio">Medio</option>
          <option value="alto">Alto</option>
        </select>
        <select className="filter-select" value={filters.rating} onChange={(e) => setFilter("rating", e.target.value)}>
          <option value="">Puntuación</option>
          <option value="5">★★★★★ 5</option>
          <option value="4">★★★★ 4+</option>
          <option value="3">★★★ 3+</option>
          <option value="2">★★ 2+</option>
          <option value="1">★ 1+</option>
        </select>
        <input
          className="filter-select"
          placeholder="Ciudad"
          value={filters.city}
          onChange={(e) => setFilter("city", e.target.value)}
          style={{ minWidth: 110 }}
        />
        <input
          className="filter-select"
          placeholder="Zona"
          value={filters.zone}
          onChange={(e) => setFilter("zone", e.target.value)}
          style={{ minWidth: 100 }}
        />
      </div>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : locals.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🍽️</div>
          <p>No se encontraron locales</p>
        </div>
      ) : (
        <div className="grid-cards">
          {locals.map((l) => <LocalCard key={l.id} local={l} />)}
        </div>
      )}
    </>
  );
}

function DishesTab() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    category: "", dateFrom: "", dateTo: "", city: "", zone: "", localId: "",
  });
  const debouncedSearch = useDebounce(search);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...(debouncedSearch ? { q: debouncedSearch } : {}), ...filters };
      const data = await api.getDishes(params);
      setDishes(data.items || []);
    } catch { setDishes([]); }
    finally { setLoading(false); }
  }, [debouncedSearch, filters]);

  useEffect(() => { load(); }, [load]);

  const setFilter = (k, v) => setFilters((f) => ({ ...f, [k]: v }));

  return (
    <>
      <div className="filter-bar">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            placeholder="Buscar platos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={filters.category} onChange={(e) => setFilter("category", e.target.value)}>
          <option value="">Categoría</option>
          <option value="entrada">Entrada</option>
          <option value="principal">Principal</option>
          <option value="postre">Postre</option>
          <option value="bebida">Bebida</option>
          <option value="otros">Otros</option>
        </select>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    <span style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>Publicado desde</span>
    <input
      type="date"
      className="filter-select"
      value={filters.dateFrom}
      onChange={(e) => setFilter("dateFrom", e.target.value)}
    />
  </div>
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    <span style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>Publicado hasta</span>
    <input
      type="date"
      className="filter-select"
      value={filters.dateTo}
      onChange={(e) => setFilter("dateTo", e.target.value)}
    />
  </div>
  </div>
        <input
          className="filter-select"
          placeholder="Ciudad"
          value={filters.city}
          onChange={(e) => setFilter("city", e.target.value)}
          style={{ minWidth: 110 }}
        />
        <input
          className="filter-select"
          placeholder="ID Local"
          value={filters.localId}
          onChange={(e) => setFilter("localId", e.target.value)}
          style={{ minWidth: 90 }}
          type="number"
        />
      </div>
      {loading ? (
        <div className="loading-spinner"><div className="spinner" /></div>
      ) : dishes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🥘</div>
          <p>No se encontraron platos</p>
        </div>
      ) : (
        <div className="grid-cards">
          {dishes.map((d) => <DishCard key={d.id} dish={d} />)}
        </div>
      )}
    </>
  );
}

export default function HomePage({ onLoginClick, onRegisterClick }) {
  const [tab, setTab] = useState("locales");
  const { isAuthenticated } = useAuth();

  return (
    <>
      <div className="hero">
        <div className="container">
          <h1 className="hero-title">
            Descubrí los mejores<br /><em>sabores</em> de tu ciudad
          </h1>
          <p className="hero-subtitle">
            Una comunidad que recorre restaurantes, cafeterías, food trucks y bares para compartir las mejores experiencias gastronómicas del Uruguay.
          </p>
          <div className="hero-actions">
            {!isAuthenticated && (
              <button className="btn btn-primary" onClick={onRegisterClick} style={{ fontSize: 15, padding: "12px 28px" }}>
                Unirme a la comunidad
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div className="tabs">
          <button className={`tab-btn ${tab === "locales" ? "active" : ""}`} onClick={() => setTab("locales")}>
            🍽️ Locales
          </button>
          <button className={`tab-btn ${tab === "platos" ? "active" : ""}`} onClick={() => setTab("platos")}>
            🥘 Platos
          </button>
        </div>
        {tab === "locales" ? <LocalsTab /> : <DishesTab />}
      </div>
    </>
  );
}
