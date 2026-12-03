-- Task 21.5: SQLite practice (posts, users, WHERE, ORDER BY, JOIN)

CREATE TABLE IF NOT EXISTS posts (
  id      INTEGER PRIMARY KEY,
  author  TEXT NOT NULL,
  title   TEXT NOT NULL,
  likes   INTEGER DEFAULT 0
);

INSERT INTO posts (author, title, likes) VALUES
  ('maisori', 'Hello SQL', 3),
  ('amina',   'Joins are fun', 7),
  ('maisori', 'Second post', 1);

-- Posts ordered by likes descending
SELECT id, author, title, likes
FROM posts
ORDER BY likes DESC;

-- Posts by one author
SELECT id, author, title, likes
FROM posts
WHERE author = 'maisori';

-- Users table and JOIN linking posts to users
CREATE TABLE IF NOT EXISTS users (
  id       INTEGER PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  role     TEXT DEFAULT 'member'
);

INSERT OR IGNORE INTO users (username, role) VALUES
  ('maisori', 'editor'),
  ('amina',   'member');

SELECT
  posts.id,
  users.username AS author,
  users.role,
  posts.title,
  posts.likes
FROM posts
JOIN users ON posts.author = users.username
ORDER BY posts.likes DESC;
