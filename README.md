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

## Week 9 — Lesson 18: Accessibility Audit (Task 18.4)
- **Before Lighthouse Accessibility Score:** <BEFORE>/100
- **After Lighthouse Accessibility Score:** <AFTER>/100
- **Checks & Fixes:** Verified keyboard focus (`Tab` / `Enter` / `Escape` on `Modal`), `<label>` associations on form inputs, descriptive button/link text, `alt` / `aria-label` fallbacks on `Avatar`, and `aria-pressed` state on topic filter buttons.

## Database Choice: SQL vs. NoSQL

**When to choose SQL (Relational):** Choose a SQL database (such as PostgreSQL or SQLite) when data fits rigid, predictable tables with strict foreign-key constraints, complex multi-table `JOIN`s, or multi-row ACID transactions—for example, financial ledgers, inventory, or strict role-permission matrices.

**When to choose NoSQL (Document):** Choose a NoSQL database like MongoDB when records map naturally to flexible JSON documents, schemas evolve quickly during feature iteration, or nested fields (such as a CommunityHub `Post` with dynamic `tags` arrays and virtual `commentList` populates) are read together without heavy relational joins.

## Database Choice: SQL vs. NoSQL

**When to choose SQL (Relational):** Choose a SQL database (such as PostgreSQL or SQLite) when data fits rigid, predictable tables with strict foreign-key constraints, complex multi-table `JOIN`s, or multi-row ACID transactions—for example, financial ledgers, inventory, or strict role-permission matrices.

**When to choose NoSQL (Document):** Choose a NoSQL database like MongoDB when records map naturally to flexible JSON documents, schemas evolve quickly during feature iteration, or nested fields (such as a CommunityHub `Post` with dynamic `tags` arrays and virtual `commentList` populates) are read together without heavy relational joins.
