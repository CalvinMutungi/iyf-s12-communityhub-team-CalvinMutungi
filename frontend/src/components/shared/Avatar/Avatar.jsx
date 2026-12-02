import { useState, useEffect } from "react";
import styles from "./Avatar.module.css";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Avatar({ src, alt, name = "", size = "md" }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const sizeClass = styles[size] || styles.md;
  const showImage = Boolean(src) && !imgFailed;

  return (
    <span
      className={`${styles.avatar} ${sizeClass}`.trim()}
      role={!showImage ? "img" : undefined}
      aria-label={!showImage ? alt || name || "User avatar" : undefined}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt || name || "User avatar"}
          className={styles.img}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span>{getInitials(name || alt)}</span>
      )}
    </span>
  );
}

export default Avatar;
