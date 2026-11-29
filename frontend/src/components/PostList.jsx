import PostCard from "./PostCard";

function PostList({ posts = [] }) {
  if (posts.length === 0) {
    return <p>No posts yet.</p>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          title={post.title}
          excerpt={post.excerpt}
          author={post.author}
          date={post.date}
        />
      ))}
    </div>
  );
}

export default PostList;
