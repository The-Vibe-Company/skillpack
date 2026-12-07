import type { BlogAuthor } from "./blog";
import { HOME_DESCRIPTION } from "./siteMetadata";
import { PRODUCTION_SITE_URL } from "./siteUrl";

export type JsonLdValue = string | number | JsonLdValue[] | JsonLdNode;
type JsonLdNode = { [key: string]: JsonLdValue };
export type JsonLdDocument = { "@context": "https://schema.org"; "@graph": JsonLdNode[] };

const ORGANIZATION_ID = `${PRODUCTION_SITE_URL}/#org`;
const WEBSITE_ID = `${PRODUCTION_SITE_URL}/#website`;
/** The one external profile the organization node may claim: the public source repository. */
export const SKILLPACK_GITHUB_URL = "https://github.com/The-Vibe-Company/skillpack";

// Facts about the Skillpack product itself, so they stay pinned to skillpack.app even on
// self-hosted deployments. Only add properties the product can back up: no ratings, a single free
// offer (Skillpack is free, matching the home FAQ), and only the GitHub repository as a profile.
export const HOME_STRUCTURED_DATA: JsonLdDocument = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Skillpack",
      description: HOME_DESCRIPTION,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      url: PRODUCTION_SITE_URL,
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Skillpack",
      url: PRODUCTION_SITE_URL,
      logo: `${PRODUCTION_SITE_URL}/brand/skillpack-favicon.svg`,
      sameAs: [SKILLPACK_GITHUB_URL],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "Skillpack",
      url: PRODUCTION_SITE_URL,
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

/** Serializes JSON-LD for an inline <script>, escaping `<` so the payload cannot close the tag. */
export function serializeJsonLd(data: JsonLdValue): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export type BlogPostingFacts = {
  headline: string;
  description: string;
  datePublished: string;
  /** The frontmatter revision day. JSON-LD falls back to `datePublished` when omitted. */
  dateModified?: string;
  url: string;
  /** Absolute URL of the post's generated share image. */
  image: string;
  /** The post's frontmatter tags. */
  keywords: readonly string[];
  author: BlogAuthor;
  /** Absolute URLs of the site root and the blog index, the post's breadcrumb trail. */
  homeUrl: string;
  blogUrl: string;
};

type JsonLdPerson = { "@type": "Person"; name: string; url?: string; image?: string; jobTitle?: string; sameAs?: string[] };
type JsonLdAuthor = JsonLdPerson | { "@type": "Organization"; name: string; url: string };

type BlogPostingNode = {
  "@type": "BlogPosting";
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  url?: string;
  mainEntityOfPage?: string;
  image?: string;
  author?: JsonLdAuthor;
  publisher?: JsonLdNode;
};

function authorNode(author: BlogAuthor): JsonLdAuthor {
  if (author.kind === "organization") return { "@type": "Organization", name: author.name, url: author.url };
  // Only the profile facts the author has are stated; an unprofiled author stays name-only.
  const person: JsonLdPerson = { "@type": "Person", name: author.name };
  if (author.url) person.url = author.url;
  // The portrait is served by skillpack.app, so self-hosted deployments still point at a real file.
  if (author.imagePath) person.image = new URL(author.imagePath, PRODUCTION_SITE_URL).href;
  if (author.jobTitle) person.jobTitle = author.jobTitle;
  if (author.sameAs && author.sameAs.length > 0) person.sameAs = [...author.sameAs];
  return person;
}

/**
 * A BlogPosting and its breadcrumb trail, stating only what the post's frontmatter and URL say:
 * the credited author, the site publisher, and the share image the site generates for it.
 */
export function blogPostingStructuredData(facts: BlogPostingFacts): JsonLdDocument {
  const posting: BlogPostingNode = {
    "@type": "BlogPosting",
    headline: facts.headline,
    description: facts.description,
    datePublished: facts.datePublished,
  };
  posting.dateModified = facts.dateModified ?? facts.datePublished;
  posting.url = facts.url;
  posting.mainEntityOfPage = facts.url;
  posting.image = facts.image;
  posting.author = authorNode(facts.author);
  posting.publisher = { "@type": "Organization", "@id": ORGANIZATION_ID, name: "Skillpack", url: PRODUCTION_SITE_URL };
  const trail = [
    { name: "Home", url: facts.homeUrl },
    { name: "Blog", url: facts.blogUrl },
    { name: facts.headline, url: facts.url },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      facts.keywords.length > 0 ? { ...posting, keywords: [...facts.keywords] } : posting,
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
    ],
  };
}

export type FaqEntry = { question: string; answer: string };

/** A FAQPage built from the entries the page renders, so it cannot drift from the visible text. */
export function faqPageStructuredData(entries: readonly FaqEntry[]): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: entries.map((entry) => ({
          "@type": "Question",
          name: entry.question,
          acceptedAnswer: { "@type": "Answer", text: entry.answer },
        })),
      },
    ],
  };
}

export type CatalogSkillFacts = {
  name: string;
  description: string;
  version: string;
  datePublished: string;
  url: string;
  /** Absolute URLs of the site root and the catalog index, the skill's breadcrumb trail. */
  homeUrl: string;
  catalogUrl: string;
};

/**
 * A listed skill and its breadcrumb trail, stating only fields the catalog API returns for the
 * validated release. Workspace identity is not asserted as an author.
 */
export function catalogSkillStructuredData(facts: CatalogSkillFacts): JsonLdDocument {
  const trail = [
    { name: "Home", url: facts.homeUrl },
    { name: "Catalog", url: facts.catalogUrl },
    { name: facts.name, url: facts.url },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: facts.name,
        description: facts.description,
        version: facts.version,
        datePublished: facts.datePublished,
        url: facts.url,
        mainEntityOfPage: facts.url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
    ],
  };
}

/** One catalog index page and the skills listed on it; positions continue across pages. */
export function catalogIndexStructuredData(input: {
  name: string;
  url: string;
  firstPosition: number;
  items: { name: string; url: string }[];
}): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: input.name,
        url: input.url,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: input.items.map((item, index) => ({
            "@type": "ListItem",
            position: input.firstPosition + index,
            name: item.name,
            url: item.url,
          })),
        },
      },
    ],
  };
}

type Crumb = { name: string; url: string };

function breadcrumbList(trail: readonly Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

/**
 * The blog index as a CollectionPage of the posts it lists, in page order, with its breadcrumb
 * trail. Only the page's own title, description and listed posts are stated.
 */
export function blogIndexStructuredData(input: {
  name: string;
  description: string;
  url: string;
  homeUrl: string;
  items: { name: string; url: string }[];
}): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: input.name,
        description: input.description,
        url: input.url,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: input.items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: item.url,
          })),
        },
      },
      breadcrumbList([
        { name: "Home", url: input.homeUrl },
        { name: "Blog", url: input.url },
      ]),
    ],
  };
}

/** The privacy policy page and its breadcrumb trail, published by the Skillpack organization. */
export function privacyPageStructuredData(input: {
  name: string;
  description: string;
  url: string;
  homeUrl: string;
}): JsonLdDocument {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: input.name,
        description: input.description,
        url: input.url,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
      },
      breadcrumbList([
        { name: "Home", url: input.homeUrl },
        { name: input.name, url: input.url },
      ]),
    ],
  };
}
