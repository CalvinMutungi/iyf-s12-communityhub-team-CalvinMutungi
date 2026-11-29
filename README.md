# Week 8: CommunityHub

## Author
- **Name:** Calvin Mutungi
- **GitHub:** [@CalvinMutungi](https://github.com/CalvinMutungi)
- **Date:** November 28, 2026

## Project Description
CommunityHub is a React web application where community members can publish updates, browse local discussions, and explore community posts. Built collaboratively with [@Magdalenewanyeki](https://github.com/Magdalenewanyeki).

## Technologies Used
- React 19
- Vite
- JavaScript (ES6+)
- HTML5
- CSS3

## Features
- Interactive community post feed displaying titles, summaries, and authors
- Create Post workflow for adding new posts to the feed
- Modular component structure (`Header`, `Footer`, `PostList`, `PostCard`, `CreatePost`)

## How to Run
1. Clone this repository:
   git clone https://github.com/CalvinMutungi/iyf-s12-communityhub-team-CalvinMutungi.git
2. Navigate to the frontend directory:
   cd iyf-s12-communityhub-team-CalvinMutungi/frontend
3. Install dependencies and run the development server:
   npm install
   npm run dev

## Lessons Learned
- Breaking UI features into reusable React components with clear props and state ownership.
- Coordinating team changes through feature branches, Pull Requests, and code reviews.

## Challenges Faced
- Aligning branch state and Git history across local and remote branches before opening Pull Requests.
- Keeping documentation and contributor attribution structured so every weekly update is easy to trace.

## SQL vs. NoSQL (Task 21.5)
I would choose SQL over NoSQL when records have clear relational links—like connecting posts to users via `user_id` and joining them in a single query—and when constraints like `NOT NULL` must be enforced directly by the database engine. That ensures bad data is rejected even if someone writes rows outside the Node app or uses another tool.

## SQL vs. NoSQL (Task 21.5)
I would choose SQL over NoSQL when records have clear relational links—like connecting posts to users via `user_id` and joining them in a single query—and when constraints like `NOT NULL` must be enforced directly by the database engine. That ensures bad data is rejected even if someone writes rows outside the Node app or uses another tool.
