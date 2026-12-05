import { useState, useEffect } from "react";
import PostCard from "./PostCard";

export default function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading posts...</p>;

  return (
    <div>
      <h2>Community Posts</h2>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          title={post.title}
          body={post.body}
          author={`User ${post.userId}`}
        />
      ))}
    </div>
  );
}
