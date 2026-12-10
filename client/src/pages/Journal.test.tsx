import { renderToStaticMarkup as renderMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { describe, expect, it } from "vitest";
import { parseHTML } from "linkedom";

import { journalEntries } from "@/content/journalEntries";
import Journal from "./Journal";
import JournalArticle from "./JournalArticle";

function renderToStaticMarkup(page: ReactNode) {
  return renderMarkup(<AuthProvider>{page}</AuthProvider>);
}

describe("Memova Journal", () => {
  it("keeps authored website links inside this deployment while leaving source links external", () => {
    const { document } = parseHTML(renderToStaticMarkup(<JournalArticle slug="rewind-on-an-older-apple-watch" />));
    const article = document.querySelector("article")!;
    expect(article.querySelector('a[href^="https://memova.ai"]')).toBeNull();
    for (const href of ["/", "/support/", "/privacy/"]) {
      const link = article.querySelector(`a[href="${href}"]`)!;
      expect(link).not.toBeNull();
      expect(link.hasAttribute("target")).toBe(false);
      expect(new URL(href, "http://localhost:4177/journal/rewind-on-an-older-apple-watch/").origin).toBe("http://localhost:4177");
    }
    expect(article.querySelector('a[href^="https://support.apple.com/"]')?.getAttribute("target")).toBe("_blank");
  });
  it("keeps the full homepage navigation on both the index and article pages", () => {
    for (const page of [
      <Journal />,
      <JournalArticle slug="rewind-on-an-older-apple-watch" />,
    ]) {
      const html = renderToStaticMarkup(page);
      const navigation =
        html.match(
          /<header[^>]*class="site-header memova-watch-header"[\s\S]*?<\/header>/
        )?.[0] ?? "";
      for (const href of [
        "/#experience",
        "/#privacy",
        "/#pro",
        "/journal/",
        "/mcp/",
      ]) {
        expect(navigation).toContain(`href="${href}"`);
      }
      expect(navigation).not.toMatch(/<a\b[^>]*>Product<\/a>/);
      expect(navigation).toContain('aria-current="page">Blog');
      expect(navigation).toContain('class="mw-control mw-download"');
      expect(navigation).toContain("Join the community");
      expect(navigation).not.toContain("Sign in");
      expect(navigation).not.toMatch(/href="\/(?:mcp\/)?login(?:[?"])/);
      expect(html).not.toContain("Join Early Access");
      expect(html).toContain('aria-controls="mobile-navigation"');
    }
  });
  it("lists Avery’s Rewind preview without restoring retired entries", () => {
    const html = renderToStaticMarkup(<Journal />);

    expect(journalEntries).toHaveLength(32);
    for (const slug of ["best-voice-recorder-for-apple-watch", "how-to-record-audio-on-apple-watch"]) {
      const entry = journalEntries.find(entry => entry.slug === slug)!;
      expect(html).toContain(`href="/journal/${slug}/"`);
      expect(entry.author).toBe("Avery");
      expect(entry.authorRole).toBe("GTM at Memova");
      const { document } = parseHTML(renderToStaticMarkup(<JournalArticle slug={slug} />));
      const article = document.querySelector("article")!;
      expect(article.querySelectorAll("h1")).toHaveLength(1);
      expect(article.querySelector(".memova-article-byline img")?.getAttribute("src")).toBe("/journal/apple-watch-guides/00-avery-author-portrait.png");
      expect(article.querySelector("time")?.outerHTML).toMatch(/datetime="2026-11-24"/i);
      expect(article.querySelector('img[src="' + entry.cover!.src + '"]')).not.toBeNull();
      for (const relatedSlug of ["best-voice-recorder-for-apple-watch", "how-to-record-audio-on-apple-watch", "apple-watch-live-rewind-siri-recap", "rewind-on-an-older-apple-watch"].filter(value => value !== slug)) {
        expect(article.querySelector(`a[href="/journal/${relatedSlug}/"]`)).not.toBeNull();
      }
      expect(article.querySelectorAll("h3")).toHaveLength(0);
    }
    expect(html).toMatch(/<h1\b[^>]*id="memova-journal-heading"[^>]*>Blog<\/h1>/);
    expect(html).not.toContain("New stories are on the way.");
    expect(html).toContain('aria-label="Filter journal notes"');
    expect(html).toMatch(/href="\/journal\/rewind-on-an-older-apple-watch\/?"/);
    expect(html).toContain("How to Get Rewind Features on an Older Apple Watch");
    expect(html).toContain("Avery · GTM at Memova");
    expect(html).toContain('src="/journal/avery.jpg"');
    expect(html).toContain('src="/journal/rewind/04-conversation.webp"');
    expect(html).toContain("6 min read");
    expect(html).not.toContain("Why we changed our onboarding story.");
    expect(html).not.toContain("The Architecture of Sleep.");
    expect(html).not.toContain("Silva · Product");
    expect(html).not.toContain("Ada · Operations");
    expect(html).not.toContain("/demo/The_Architecture_of_Sleep/");
    expect(html).not.toContain("More notes are being prepared.");
    expect(html).not.toContain("data-product-journal");
    expect(html).toContain('href="/#experience"');
    expect(html).toContain('href="/#privacy"');
    expect(html).toContain('href="/#pro"');
    expect(html).not.toContain('href="/#act"');
    expect(html).not.toContain('href="/product-demo/"');
    expect(html).not.toContain('href="/#product"');
    expect(html).not.toContain('href="/#use-cases"');
    expect(html).not.toContain('href="/#trust"');
    expect(html).toContain('href="/#top"');
  });

  it.each([
    ["apple-watch-voice-memos-guide", "Ada", "GTM", "/journal/ada.jpg"],
    ["siri-recap-supported-devices", "Avery", "GTM at Memova", "/journal/apple-watch-guides/00-avery-author-portrait.png"],
    ["offline-transcription-apps", "Avery", "GTM at Memova", "/journal/apple-watch-guides/00-avery-author-portrait.png"],
    ["ai-conversation-recorder-apple-watch", "Avery", "GTM at Memova", "/journal/apple-watch-guides/00-avery-author-portrait.png"],
  ])("publishes %s with its supplied author, final artwork, and release date", (slug, author, role, avatar) => {
    const entry = journalEntries.find(entry => entry.slug === slug)!;
    const { document: index } = parseHTML(renderToStaticMarkup(<Journal />));
    const card = index.querySelector(`.memova-journal-entry > a[href="/journal/${slug}/"]`)!;
    expect(card.textContent).toContain(`${author} · ${role}`);
    expect(card.querySelector("time")?.outerHTML).toMatch(/datetime="2026-11-25"/i);
    expect(card.querySelector(`img[src="${avatar}"]`)).not.toBeNull();
    const { document } = parseHTML(renderToStaticMarkup(<JournalArticle slug={slug} />));
    const article = document.querySelector("article")!;
    expect(article.querySelectorAll("h1")).toHaveLength(1);
    expect(article.querySelector("h1")?.textContent).toBe(entry.title);
    expect(article.querySelector(".memova-article-byline img")?.getAttribute("src")).toBe(avatar);
    expect(article.querySelector("time")?.outerHTML).toMatch(/datetime="2026-11-25"/i);
    expect(article.querySelectorAll("h3")).toHaveLength(0);
    expect(article.querySelector('a[href^="https://memova.ai"]')).toBeNull();
    const imageSources = Array.from(article.querySelectorAll("figure > button > img")).map(image => {
      expect(image.getAttribute("width")).toBe("2000");
      expect(image.getAttribute("height")).toBe("1250");
      expect(image.getAttribute("alt")?.trim()).toBeTruthy();
      return image.getAttribute("src");
    });
    expect(imageSources).toHaveLength(3);
    expect(new Set(imageSources).size).toBe(3);
    expect(imageSources).toContain(entry.cover!.src);
    expect(imageSources.every(src => src?.startsWith(`/journal/${slug}/`))).toBe(true);
    for (const table of Array.from(article.querySelectorAll("table"))) {
      expect(table.querySelectorAll("thead th")).toHaveLength(3);
      for (const row of Array.from(table.querySelectorAll("tbody tr"))) expect(row.querySelectorAll("th, td")).toHaveLength(3);
    }
    for (const relatedSlug of ["best-voice-recorder-for-apple-watch", "how-to-record-audio-on-apple-watch"]) {
      expect(article.querySelector(`a[href="/journal/${relatedSlug}/"]`)).not.toBeNull();
    }
  });

  it.each([
    ["ai-necklace-recorder-vs-apple-watch", "59-ai-necklace-vs-watch-cover.webp", 4, "2026-12-10"],
    ["remember-names-and-details", "61-remember-names-cover.webp", 3, "2026-12-10"],
    ["lifelogging-apple-watch", "55-lifelogging-apple-watch-cover.webp", 5, "2026-12-09"],
    ["lecture-recording-app-apple-watch", "57-lecture-recording-cover.webp", 5, "2026-12-09"],
    ["granola-alternative", "53-granola-alternative-cover.webp", 4, "2026-12-08"],
    ["otter-alternative-in-person", "51-otter-alternative-in-person-cover.webp", 4, "2026-12-08"],
    ["watchos-27-audio-features", "49-watchos-27-audio-features-cover.webp", 5, "2026-12-07"],
    ["plaud-alternative-apple-watch", "47-plaud-alternative-cover.webp", 4, "2026-12-07"],
    ["apple-watch-dictation-vs-recording", "45-dictation-vs-recording-cover.webp", 4, "2026-12-07"],
    ["apple-watch-voice-journal", "43-apple-watch-voice-journal-cover.webp", 6, "2026-12-04"],
    ["apple-watch-vs-personal-voice-recorder", "41-watch-vs-personal-recorder-cover.webp", 4, "2026-12-04"],
    ["in-person-meeting-notes-apple-watch", "39-in-person-meeting-notes-cover.webp", 5, "2026-12-04"],
    ["personal-knowledge-base-from-conversations", "37-conversation-knowledge-base-cover.webp", 4, "2026-12-03"],
    ["personal-ai-memory", "35-personal-ai-memory-cover.webp", 4, "2026-12-03"],
    ["best-ai-voice-recorder", "33-best-ai-voice-recorder-cover.webp", 4, "2026-12-02"],
    ["free-ai-transcription-without-uploading", "31-free-transcription-no-upload-cover.webp", 4, "2026-12-02"],
    ["how-long-can-apple-watch-record", "29-how-long-can-apple-watch-record-cover.webp", 4, "2026-12-02"],
    ["conversation-transcription-app", "27-conversation-transcription-cover.webp", 4, "2026-12-01"],
    ["apple-watch-transcription-app", "19-apple-watch-transcription-app-cover.webp", 3, "2026-11-30"],
    ["ai-second-brain", "21-ai-second-brain-cover.webp", 4, "2026-11-30"],
    ["live-rewind-vs-voice-recorder-app", "23-live-rewind-vs-recorder-cover.webp", 4, "2026-11-30"],
    ["apple-watch-voice-notes", "25-apple-watch-voice-notes-cover.webp", 4, "2026-11-30"],
  ])("lists %s and renders the final supplied figures in its article", (slug, cover, count, date) => {
    const route = `/journal/${slug}/`;
    const entry = journalEntries.find(item => item.slug === slug)!;
    const { document: index } = parseHTML(renderToStaticMarkup(<Journal />));
    const card = index.querySelector(`.memova-journal-entry > a[href="${route}"]`)!;
    expect(card.textContent).toContain(entry.title);
    expect(card.querySelector("time")?.outerHTML).toMatch(new RegExp(`datetime="${date}"`, "i"));

    const { document } = parseHTML(renderToStaticMarkup(<JournalArticle slug={slug} />));
    const article = document.querySelector("article")!;
    expect(article.querySelectorAll("h1")).toHaveLength(1);
    expect(article.querySelector("h1")?.textContent).toBe(entry.title);
    const byline = article.querySelector(".memova-article-byline")!;
    expect(byline.querySelector("strong")?.textContent).toBe("Avery");
    expect(byline.textContent).toContain("GTM at Memova");
    expect(article.querySelector("time")?.outerHTML).toMatch(new RegExp(`datetime="${date}"`, "i"));
    expect(article.querySelector('a[href^="https://memova.ai"]')).toBeNull();
    const figures = Array.from(article.querySelectorAll("figure > button > img"));
    expect(figures).toHaveLength(count);
    expect(figures[0].getAttribute("src")).toBe(route + cover);
    expect(new Set(figures.map(image => image.getAttribute("src"))).size).toBe(count);
    for (const figure of figures) expect(figure.getAttribute("alt")?.trim()).toBeTruthy();
  });

  it("preserves the new articles' reviewed figure order and native image proportions", () => {
    const necklace = "ai-necklace-recorder-vs-apple-watch";
    const names = "remember-names-and-details";
    const necklaceDoc = parseHTML(renderToStaticMarkup(<JournalArticle slug={necklace} />)).document;
    const namesDoc = parseHTML(renderToStaticMarkup(<JournalArticle slug={names} />)).document;
    const images = (doc: typeof necklaceDoc) =>
      Array.from(doc.querySelectorAll("article figure > button > img"));
    expect(images(necklaceDoc).map(image => image.getAttribute("src")?.split("/").pop())).toEqual([
      "59-ai-necklace-vs-watch-cover.webp",
      "60-necklace-or-watch.webp",
      "12-ai-conversation-recorder-cover.webp",
      "10-where-your-audio-goes.webp",
    ]);
    const namesImages = images(namesDoc);
    expect(namesImages.map(image => image.getAttribute("src")?.split("/").pop())).toEqual([
      "61-remember-names-cover.webp",
      "62-three-line-note.webp",
      "03-memova-search-english-v8.png",
    ]);
    expect(namesImages[2].getAttribute("width")).toBe("980");
    expect(namesImages[2].getAttribute("height")).toBe("2000");
    expect(namesImages[2].closest("figure")?.querySelector("figcaption")?.textContent)
      .toBe("Memova · Prototype preview · Sample content");
  });

  it("lists Ada’s Recap article and preserves its authored structure", () => {
    const slug = "apple-watch-live-rewind-siri-recap";
    const { document: index } = parseHTML(renderToStaticMarkup(<Journal />));
    const card = index.querySelector(`.memova-journal-entry > a[href="/journal/${slug}/"]`);
    expect(card?.textContent).toContain("Ada · GTM");
    expect(card?.querySelector('img[src="/journal/ada.jpg"]')).not.toBeNull();

    const { document } = parseHTML(renderToStaticMarkup(<JournalArticle slug={slug} />));
    const article = document.querySelector("article")!;
    expect(article.querySelector("h1")?.textContent).toContain("A Summary Is Only the Beginning");
    expect(article.querySelector("time")?.outerHTML).toMatch(/datetime="2026-11-05"/i);
    expect(article.querySelectorAll("nav[aria-label='On this page'] a")).toHaveLength(7);
    expect(article.querySelectorAll("section ol li")).toHaveLength(5);
    expect(article.querySelectorAll("figure figcaption")).toHaveLength(4);
    expect(article.querySelector('figure img[width="2000"][height="1250"]')).not.toBeNull();
    expect(article.querySelector('a[href="/journal/rewind-on-an-older-apple-watch/"]')).not.toBeNull();
    expect(article.textContent).not.toContain("SEO / GEO Metadata");
  });

  it("renders the reviewed tutorial, author, images, and FAQ at its independent route", () => {
    const html = renderToStaticMarkup(
      <JournalArticle slug="rewind-on-an-older-apple-watch" />
    );

    expect(html).toContain("How to Get Rewind Features on an Older Apple Watch");
    expect(html).toContain("Coming soon · Memova Pro");
    expect(html).toMatch(/<strong\b[^>]*>Avery<\/strong>/);
    expect(html).toContain("GTM at Memova");
    expect(html).toContain('src="/journal/avery.jpg"');
    expect(html).not.toContain("<time");
    expect(html).toContain('aria-label="On this page"');
    expect(html).toContain('href="#planned-workflow"');
    expect(html).toContain("How Memova Rewind Is Being Designed");
    const images = [
      "/journal/rewind/01-settings.webp",
      "/journal/rewind/02-window-options.webp",
      "/journal/rewind/03-double-tap-gesture.webp",
      "/journal/rewind/04-conversation.webp",
    ];
    for (const image of images) expect(html).toContain(`src="${image}"`);
    expect(html.indexOf(images[0])).toBeLessThan(html.indexOf(images[1]));
    expect(html.indexOf(images[1])).toBeLessThan(html.indexOf(images[2]));
    expect(html.indexOf(images[2])).toBeLessThan(html.indexOf(images[3]));
    expect(html).not.toContain("03-apple-watch-digital-crown-rewind");
    expect(html).toContain("Enlarge image:");
    expect(html).toContain("Close enlarged image");
    expect(html).toContain('id="faq"');
    expect(html).toContain("Is Memova Rewind available now?");
    expect(html).toContain("Not yet. Rewind is coming soon");
    expect(html).toContain("How will I activate Memova Rewind?");
    expect(html).toContain("Does installing Memova enable Apple Live Rewind?");
    expect(html).toContain('href="https://support.apple.com/en-us/148354"');
    expect(html).toContain('href="https://apps.apple.com/us/app/memova-ai/id6796284954"');
    expect(html).toContain('href="https://discord.com/invite/E9u5FFvhdu"');
    expect(html).not.toContain("**Memova Rewind");
    expect(html).not.toContain("IMAGE 01");
    expect(html).not.toContain("SEO Title");
  });

  it("keeps upcoming controls and compatibility separate from currently available features", () => {
    const html = renderToStaticMarkup(
      <JournalArticle slug="rewind-on-an-older-apple-watch" />
    );

    expect(html).toContain("Bring your index finger and thumb together twice to open Memova Rewind (coming soon) and revisit what was just said.");
    expect(html).not.toMatch(/double[\s-]*(?:press|click)\s+(?:the\s+)?side button/i);
    expect(html).toContain("they do not confirm compatibility for the upcoming Rewind feature");
    expect(html).toContain("What Can You Use in Memova Today?");
    expect(html).toContain("Local transcription and text search can work offline");
    expect(html).not.toContain("The Memova column");
    expect(html).not.toContain("App Performance");
  });

  it("does not expose retired article bodies at their former slugs", () => {
    for (const slug of [
      "why-we-changed-our-onboarding-story",
      "the-architecture-of-sleep",
    ]) {
      const html = renderToStaticMarkup(<JournalArticle slug={slug} />);

      expect(html).toContain("Article not found.");
      expect(html).toContain("Back to Blog");
      expect(html).not.toContain("The problem was not a missing tour.");
      expect(html).not.toContain("What we are testing next.");
      expect(html).not.toContain("The Architecture of Sleep.");
      expect(html).not.toContain("Published note");
      expect(html).not.toContain("Silva · Product");
      expect(html).not.toContain("Ada · Operations");
    }
  });
});
