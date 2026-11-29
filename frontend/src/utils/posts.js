export function filterPostsByQuery(posts, query) {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return posts;

  return posts.filter(
    (post) =>
      post.title.toLowerCase().includes(trimmed) ||
      post.author.toLowerCase().includes(trimmed)
  );
}
