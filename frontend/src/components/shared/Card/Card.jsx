import styles from "./Card.module.css";

export function Card({ title, children, className = "", ...props }) {
  return (
    <section className={`${styles.card} ${className}`.trim()} {...props}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.body}>{children}</div>
    </section>
  );
}

export default Card;
