function Sidebar({ title = "Highlights", items = [] }) {
  return (
    <aside className="sidebar">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
