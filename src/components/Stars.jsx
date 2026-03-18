export default function Stars({ value, onChange, size = 16 }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`star ${n <= value ? "filled" : "empty"}`}
          style={{ fontSize: size, cursor: onChange ? "pointer" : "default" }}
          onClick={() => onChange && onChange(n)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
