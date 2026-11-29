import { describe, expect, it } from "vitest";
import { filterPostsByQuery } from "./posts";

describe("filterPostsByQuery", () => {
  const posts = [
    { id: 1, title: "Vite Setup Guide", author: "Calvin Mutungi" },
    { id: 2, title: "React Props Deep Dive", author: "Amina Otieno" },
  ];

  it("returns all posts when query is blank", () => {
    expect(filterPostsByQuery(posts, "  ")).toHaveLength(2);
  });

  it("matches case-insensitively by title or author", () => {
    expect(filterPostsByQuery(posts, "amina")).toHaveLength(1);
    expect(filterPostsByQuery(posts, "vite")[0].id).toBe(1);
  });
});
