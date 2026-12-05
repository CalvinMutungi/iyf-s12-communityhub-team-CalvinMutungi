import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome to Community Connect</h1>
      <p>Find help, share resources, and connect with your community.</p>
      <Link to="/posts">
        <button>View Posts</button>
      </Link>
      <Link to="/about" style={{ marginLeft: "10px" }}>
        <button>About Us</button>
      </Link>
    </div>
  );
}
