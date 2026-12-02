import styles from "./Button.module.css";

export function Button({
  children,
  variant = "primary",
  size = "medium",
  loading = false,
  disabled = false,
  fullWidth = false,
  type = "button",
  onClick,
  ...props
}) {
  const className = [
    styles.btn,
    styles[variant] || styles.primary,
    styles[size] || styles.medium,
    fullWidth ? styles.fullWidth : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={className}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}

export default Button;
