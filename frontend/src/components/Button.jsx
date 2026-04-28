export default function Button({ children, variant = "primary", onClick }) {
    return (
      <button
        onClick={onClick}
        className={`btn ${variant === "secondary" ? "btn-secondary" : "btn-primary"}`}
      >
        {children}
      </button>
    );
  }