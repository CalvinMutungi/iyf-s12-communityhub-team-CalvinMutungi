export default function Header({ postCount }) {
  return (
    <header className="top-bar">
      <div className="wrap top-bar-row">
        <div>
          <h1 className="site-name">CommunityHub</h1>
          <p className="site-tagline">Member posts, local updates, and open threads</p>
        </div>
        <span className="count-pill">{postCount} posts</span>
      </div>
    </header>
  );
}
