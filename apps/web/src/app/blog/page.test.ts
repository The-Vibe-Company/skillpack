// @vitest-environment happy-dom

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";
import { loadBlogPosts } from "@/lib/blog";
import BlogIndexPage, { metadata } from "./page";

// SAFETY: React's test harness reads this documented global flag; the test owns its boolean value.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const roots: Root[] = [];

async function renderIndex(): Promise<HTMLElement> {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  roots.push(root);
  await act(async () => {
    root.render(React.createElement(BlogIndexPage));
  });
  return container;
}

afterEach(() => {
  act(() => roots.splice(0).forEach((root) => root.unmount()));
  document.body.innerHTML = "";
});

describe("public blog index", () => {
  it("opens with a kicker, one H1 and a short subtitle", async () => {
    const container = await renderIndex();
    const hero = container.querySelector(".v10-bloghome__hero");

    expect(container.querySelectorAll("h1")).toHaveLength(1);
    expect(hero?.querySelector(".lp-kick")?.textContent).toBe("Skillpack blog");
    expect(hero?.querySelector("h1")?.textContent).toBe("Guides to SKILL.md and Agent Skills");
    expect(hero?.querySelector(".lp-sub")?.textContent).toBe(
      "Writing, versioning and sharing skills for your team's coding agents.",
    );
  });

  it("features the newest post, then lists every other post newest first", async () => {
    const container = await renderIndex();
    const posts = loadBlogPosts();
    const cards = Array.from(container.querySelectorAll(".v10-postcard"));

    expect(cards.map((card) => card.querySelector(".v10-postcard__title a")?.getAttribute("href"))).toEqual(
      posts.map((post) => `/blog/${post.slug}`),
    );
    expect(cards[0]?.classList.contains("v10-postcard--featured")).toBe(true);
    expect(cards[0]?.querySelector("h2")).not.toBeNull();
    expect(cards.slice(1).every((card) => card.querySelector("h3"))).toBe(true);
    expect(cards.slice(1).every((card) => !card.classList.contains("v10-postcard--featured"))).toBe(true);
    // With a single post there is no empty "More posts" grid.
    expect(container.querySelector(".v10-bloghome__more") === null).toBe(posts.length === 1);
  });

  it("gives each card a cover, date, reading time, description and topic tags", async () => {
    const container = await renderIndex();
    const guide = Array.from(container.querySelectorAll(".v10-postcard")).find(
      (card) => card.querySelector(".v10-postcard__title a")?.getAttribute("href") === "/blog/what-is-skill-md",
    );

    expect(guide?.querySelector(".v10-postcard__title")?.textContent).toBe("SKILL.md Format: Spec, Fields and Examples to Copy (2026)");
    expect(guide?.querySelector(".v10-postcard__desc")?.textContent).toMatch(/^SKILL\.md format in plain words: a complete example file/);
    expect(guide?.querySelector("time")?.getAttribute("datetime")).toBe("2026-10-13");
    expect(guide?.querySelector("time")?.textContent).toBe("October 13, 2026");
    expect(guide?.querySelector(".v10-postmeta")?.textContent).toMatch(/\d+ min read$/);
    expect(Array.from(guide?.querySelectorAll(".v10-tags li") ?? []).map((tag) => tag.textContent)).toEqual([
      "SKILL.md",
      "Agent Skills",
    ]);

    // The cover is drawn from the post's own title and tags and hidden from assistive technology.
    const cover = guide?.querySelector(".v10-cover");
    expect(cover?.getAttribute("aria-hidden")).toBe("true");
    expect(cover?.querySelector(".v10-cover__title")?.textContent).toBe(
      "SKILL.md Format: Spec, Fields and Examples to Copy (2026)",
    );
    // One link per card: the stretched title link.
    expect(guide?.querySelectorAll("a")).toHaveLength(1);
  });

  it("titles itself for agent skills guides and canonicalizes to /blog", () => {
    // The root layout template appends " · Skillpack", so the page title must stay bare.
    expect(metadata.title).toBe("Agent Skills Guides for Claude Code & Codex");
    expect(metadata.openGraph?.title).toBe("Agent Skills Guides for Claude Code & Codex · Skillpack");
    expect(metadata.twitter?.title).toBe("Agent Skills Guides for Claude Code & Codex · Skillpack");
    const descriptionLength = metadata.description?.length ?? 0;
    expect(descriptionLength).toBeGreaterThanOrEqual(140);
    expect(descriptionLength).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe("/blog");
    expect(metadata.openGraph?.url).toBe("/blog");
  });

  it("renders one JSON-LD script with a CollectionPage, an ItemList of every post and a breadcrumb", async () => {
    const container = await renderIndex();
    const scripts = container.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts).toHaveLength(1);

    const data = JSON.parse(scripts[0]?.textContent ?? "");
    const graph = data["@graph"];
    const posts = loadBlogPosts();
    const collection = graph.find((node: { "@type": string }) => node["@type"] === "CollectionPage");
    const crumbs = graph.find((node: { "@type": string }) => node["@type"] === "BreadcrumbList");

    expect(data["@context"]).toBe("https://schema.org");
    expect(collection.name).toBe(metadata.title);
    expect(collection.description).toBe(metadata.description);
    expect(collection.url).toMatch(/\/blog$/);
    expect(collection.isPartOf).toEqual({ "@id": "https://skillpack.app/#website" });
    expect(collection.mainEntity["@type"]).toBe("ItemList");
    const items = collection.mainEntity.itemListElement;
    expect(items).toHaveLength(posts.length);
    items.forEach((item: { "@type": string; position: number; name: string; url: string }, index: number) => {
      expect(item["@type"]).toBe("ListItem");
      expect(item.position).toBe(index + 1);
      expect(item.name).toBe(posts[index]?.title);
      expect(item.url).toMatch(new RegExp(`/blog/${posts[index]?.slug}$`));
    });
    expect(crumbs.itemListElement.map((crumb: { name: string }) => crumb.name)).toEqual(["Home", "Blog"]);
  });
});
