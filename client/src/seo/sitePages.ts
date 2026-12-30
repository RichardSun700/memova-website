import { aboutCopy, founders } from "../content/about";
import { journalEntries } from "../content/journalEntries";
import { BRAND_DESCRIPTION, HOMEPAGE_METADATA, SITE_URL, getBrandEntities } from "./brandIdentity";
export { SITE_URL, SOCIAL_IMAGE } from "./brandIdentity";

export type ChangeFrequency = "weekly" | "monthly" | "yearly";
export type SchemaType =
  | "WebPage"
  | "AboutPage"
  | "SoftwareApplication"
  | "MobileApplication"
  | "Article";

export type SitePage = {
  path: string;
  canonicalPath?: string;
  title: string;
  description: string;
  index: boolean;
  changeFrequency: ChangeFrequency;
  priority: number;
  summary: string;
  schemaType: SchemaType;
  /** Authored HTML entry after Vite has resolved its module assets. */
  staticHtml?: string;
  hero?: {
    eyebrow: string;
    title: string;
    intro: string;
  };
};

const publicPages: SitePage[] = [
  {
    path: "/",
    title: HOMEPAGE_METADATA.en.title,
    description: HOMEPAGE_METADATA.en.description,
    index: true,
    changeFrequency: "weekly",
    priority: 1,
    summary:
      BRAND_DESCRIPTION,
    schemaType: "MobileApplication",
    hero: {
      eyebrow: "MEMOVA FOR APPLE WATCH",
      title: "The Apple Watch voice recorder that remembers your day",
      intro:
        "Tap to record on Apple Watch. Keep going with the screen off. Transcribe and search offline on iPhone. Find the original words.",
    },
  },
  {
    path: "/about",
    title: aboutCopy.en.title,
    description: aboutCopy.en.description,
    index: true,
    changeFrequency: "monthly",
    priority: 0.7,
    summary: aboutCopy.en.intro,
    schemaType: "AboutPage",
    hero: {
      eyebrow: "MEMOVA LLC",
      title: aboutCopy.en.title,
      intro: aboutCopy.en.intro,
    },
  },
  {
    path: "/journal",
    title: "Blog — Memova",
    description: "Stories, product updates, and ideas from the Memova team.",
    index: true,
    changeFrequency: "weekly",
    priority: 0.8,
    summary:
      "Product updates, stories, and ideas from the Memova team. New articles will appear here when they are published.",
    schemaType: "WebPage",
    hero: {
      eyebrow: "Memova Blog",
      title: "Blog",
      intro: "Stories, product updates, and ideas from the Memova team.",
    },
  },
  ...journalEntries
    .filter(entry => !entry.href)
    .map(
      (entry): SitePage => ({
        path: `/journal/${entry.slug}`,
        canonicalPath: entry.canonicalPath,
        title: entry.seoTitle ?? `${entry.title} — Memova Blog`,
        description: entry.metaDescription ?? entry.summary,
        index: true,
        changeFrequency: "monthly",
        priority: 0.78,
        summary: entry.summary,
        schemaType: "Article",
        hero: {
          eyebrow: `Memova Blog · ${entry.week}`,
          title: entry.title,
          intro: entry.summary,
        },
      })
    ),
  {
    path: "/product-journal",
    title: "Memova Product Journal — From Context to Compounding Knowledge",
    description:
      "Explore the complete Memova product journey from everyday context through Notes, Books, Pages, approved actions, and knowledge that compounds.",
    index: true,
    changeFrequency: "weekly",
    priority: 0.85,
    summary:
      "The Memova Product Journal is a self-contained, chapter-based walkthrough showing how selected context becomes source-linked Notes, living Books, useful Pages, approved actions, and durable knowledge.",
    schemaType: "WebPage",
    hero: {
      eyebrow: "Product Journal",
      title: "Follow context as it becomes compounding knowledge.",
      intro:
        "Open the complete six-chapter Memova story, explore at your own pace, and close it whenever you are ready to return to the website.",
    },
  },
  {
    path: "/mcp",
    title: "Connect Memova Next to your AI assistant",
    description:
      "Connect your saved Memova Next cloud data to an AI assistant with read-only access. Sign in, review permissions, and manage connected clients.",
    index: true,
    changeFrequency: "monthly",
    priority: 0.65,
    summary:
      "Memova Next MCP gives an AI assistant read-only access to saved cloud hour notes, inspiration candidates, Timeline and My Day, memories, health samples, and recording markers. Pro is not required for reading.",
    schemaType: "WebPage",
    hero: {
      eyebrow: "Memova Next MCP",
      title: "Bring your Memova records into your AI chat.",
      intro:
        "Connect Memova Next, review read-only access, and return to your assistant to use your saved cloud data.",
    },
  },
  {
    path: "/mcp/setup",
    title: "Set up Memova Next MCP",
    description: "Install Memova Next MCP in your AI assistant, approve read-only access, and verify the connection in your current chat.",
    index: true,
    changeFrequency: "monthly",
    priority: 0.6,
    summary: "Add the Memova Next MCP endpoint, sign in with your App email, approve next.read, then return to the same assistant chat to verify account and search access. Manage or revoke a connection at any time.",
    schemaType: "WebPage",
    hero: {
      eyebrow: "Memova Next MCP",
      title: "Connect Memova Next",
      intro: "Read your saved cloud data in the assistant you use. No Pro subscription is required for read access.",
    },
  },
  {
    path: "/support",
    title: "Memova Support — Plugin, MCP, Account and Privacy Help",
    description:
      "Contact Memova for help with the Plugin, MCP connections, accounts, knowledge bases, privacy requests, and security questions.",
    index: true,
    changeFrequency: "monthly",
    priority: 0.4,
    summary:
      "Memova Support provides a public contact point for Plugin, MCP, account, knowledge-base, privacy, and security questions, including guidance for safe diagnostics and account data requests.",
    schemaType: "WebPage",
    hero: {
      eyebrow: "Memova Support",
      title: "How can we help?",
      intro:
        "Get help with your Memova account, Plugin, MCP connection, knowledge base, privacy request, or security question.",
    },
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Memova – Apple Watch Voice Recorder",
    description:
      "How Memova handles data: local recording, offline transcription and search, optional Azure cloud processing, and temporary retention of up to 24 hours.",
    index: true,
    changeFrequency: "yearly",
    priority: 0.35,
    summary:
      "The privacy policy for Memova, listed as Memova AI on the App Store and made by MEMOVA LLC, explains local offline recording, optional Azure cloud processing, immediate deletion of uploaded audio after transcription, and temporary task delivery for up to 24 hours with deletion on download.",
    schemaType: "WebPage",
  },
  {
    path: "/terms",
    title: "Terms of Service — Memova",
    description:
      "Review the terms that govern access to and use of Memova products, websites, software, integrations, and related services.",
    index: true,
    changeFrequency: "yearly",
    priority: 0.3,
    summary:
      "The Memova terms explain the conditions that govern use of the website, software, integrations, accounts, user content, and related services.",
    schemaType: "WebPage",
  },
];

const privatePage: SitePage = {
  path: "/private",
  title: "Memova Account",
  description: "Private Memova account and connection page.",
  index: false,
  changeFrequency: "yearly",
  priority: 0,
  summary:
    "This private Memova account or connection page is not intended for search indexing.",
  schemaType: "WebPage",
};

const frameworkPreviewPage: SitePage = {
  ...privatePage,
  path: "/framework-preview",
  title: "Memova Homepage Framework Preview",
  description:
    "Local preview of the evolving Memova homepage framework and interaction design.",
  summary:
    "A private local preview used to review the Memova homepage narrative, product examples, responsive layout, and scroll-driven Book interaction before publication.",
};

const notFoundPage: SitePage = {
  ...privatePage,
  path: "/404",
  title: "Page Not Found — Memova",
  description: "The requested Memova page could not be found.",
  summary:
    "The requested page does not exist and should not appear in search results.",
};

const privatePrefixes = [
  "/login",
  "/profile",
  "/connected-clients",
  "/settings/",
  "/mcp/oauth/",
  "/mcp/login",
  "/user-cases/demos/",
];

export const sitePages = publicPages;

export function getSitePage(pathname: string): SitePage {
  const normalized = pathname !== "/" ? pathname.replace(/\/+$/, "") : pathname;
  if (normalized === "/framework-preview") {
    return frameworkPreviewPage;
  }
  if (normalized === "/privacy-policy") {
    return publicPages.find(page => page.path === "/privacy")!;
  }
  const exact = publicPages.find(page => page.path === normalized);
  if (exact) return exact;
  if (
    privatePrefixes.some(
      prefix => normalized === prefix || normalized.startsWith(prefix)
    )
  ) {
    return { ...privatePage, path: normalized };
  }
  return { ...notFoundPage, path: normalized };
}

export function getCanonicalUrl(page: SitePage): string {
  const url = new URL(page.canonicalPath ?? page.path, SITE_URL);
  if (page.index) url.pathname = url.pathname.replace(/\/+$/, "") + "/";
  return url.toString();
}

export function getStructuredData(page: SitePage, language = "en-US") {
  const url = getCanonicalUrl(page);
  const { organization, website, app } = getBrandEntities(language);
  if (page.path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [organization, website, app],
    };
  }
  const base = {
    "@context": "https://schema.org",
    "@type": page.schemaType,
    "@id": `${url}#webpage`,
    name: page.title,
    description: page.description,
    url,
    inLanguage: language,
    isPartOf: { "@id": website["@id"] },
    publisher: { "@id": organization["@id"] },
    ...(page.path === "/privacy" ? { about: { "@id": app["@id"] } } : {}),
  };

  if (page.schemaType === "AboutPage") {
    const locale = language.startsWith("zh") ? "zh" : "en";
    return {
      ...base,
      mainEntity: {
        ...organization,
        founder: founders.map(person => ({
          "@type": "Person",
          name: person[locale].name,
          jobTitle: person[locale].role,
          sameAs: person.website ? [person.linkedin, person.website] : [person.linkedin],
        })),
      },
    };
  }

  if (page.schemaType === "Article") {
    const entry = journalEntries.find(entry => page.path === `/journal/${entry.slug}`);
    if (entry) return {
      ...base,
      headline: entry.title,
      author: {
        "@type": "Person",
        name: entry.author,
        ...(entry.authorRole ? { jobTitle: entry.authorRole } : {}),
        ...(entry.authorAvatar ? { image: new URL(entry.authorAvatar, SITE_URL).toString() } : {}),
      },
      ...(entry.isoDate ? { datePublished: entry.isoDate } : {}),
      ...(entry.cover ? { image: new URL(entry.cover.src, SITE_URL).toString() } : {}),
    };
  }

  if (page.schemaType === "SoftwareApplication") {
    return {
      ...base,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "iOS, watchOS",
    };
  }

  return base;
}
