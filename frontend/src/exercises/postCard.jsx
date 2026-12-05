export default function PostCard({ title, body, author }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "12px", margin: "10px 0", borderRadius: "8px" }}>
      <h3>{title}</h3>
      <p>{body}</p>
      <small>By: {author}</small>
    </div>
  );
}
