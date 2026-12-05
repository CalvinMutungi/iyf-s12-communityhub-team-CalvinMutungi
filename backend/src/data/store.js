const posts = [
  {
    id: 1,
    title: "Getting Started with Node.js",
    content: "Node.js is a JavaScript runtime built on Chrome's V8 engine.",
    author: "Calvin Mutungi",
    createdAt: "2026-01-15T10:00:00.000Z",
    likes: 10,
    comments: [
      { id: 1, author: "Magdalene", text: "Great intro to Node basics!", createdAt: "2026-01-15T11:00:00.000Z" }
    ]
  },
  {
    id: 2,
    title: "Express.js Fundamentals",
    content: "Express makes building REST APIs and middleware clean and fast.",
    author: "Magdalene Wanyeki",
    createdAt: "2026-01-16T14:30:00.000Z",
    likes: 15,
    comments: []
  }
];

const users = [
  { id: 1, name: "Calvin Mutungi", email: "calvin@example.com" },
  { id: 2, name: "Magdalene Wanyeki", email: "magdalene@example.com" }
];

module.exports = {
  posts,
  users,
  nextPostId: 3,
  nextUserId: 3,
  nextCommentId: 2
};
