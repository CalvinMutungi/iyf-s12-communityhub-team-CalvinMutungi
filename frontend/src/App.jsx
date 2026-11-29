import Layout from "./components/Layout";
import PostList from "./components/PostList";
import Sidebar from "./components/Sidebar";
import Button from "./components/Button";

function App() {
  const samplePosts = [
    {
      id: 1,
      title: "Setting Up React with Vite",
      excerpt: "Scaffolding a clean React 19 app and keeping exercise code isolated.",
      author: "Calvin Mutungi",
      date: "Nov 29, 2026",
    },
    {
      id: 2,
      title: "Props and Component Composition",
      excerpt: "Passing data down cleanly and wrapping page sections with children.",
      author: "Amina Otieno",
      date: "Nov 28, 2026",
    },
  ];

  const highlights = ["Task 15.1: Setup", "Task 15.3: Props", "Task 15.4: Composition"];

  return (
    <Layout>
      <h2>Welcome to CommunityHub</h2>
      <Button text="New Post" variant="primary" />
      <PostList posts={samplePosts} />
      <Sidebar title="Sprint Topics" items={highlights} />
    </Layout>
  );
}

export default App;
