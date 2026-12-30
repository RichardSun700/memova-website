import { useEffect } from "react";
import { useLocation } from "wouter";
import { aboutCopy } from "@/content/about";
import { getLegalPageMetadata, useLegalLanguage } from "./legalLanguage";
import {
  SOCIAL_IMAGE,
  getCanonicalUrl,
  getSitePage,
  getStructuredData,
} from "./sitePages";

function setMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
}

export default function SiteMetadata() {
  const [location] = useLocation();
  const language = useLegalLanguage();
  const localized = getSitePage(location).path === "/about"
    ? { ...aboutCopy[language], htmlLang: language === "zh" ? "zh-CN" : "en-US" }
    : getLegalPageMetadata(location, language);
  const { title, description, htmlLang = "en-US" } = localized ?? {};

  useEffect(() => {
    const originalPage = getSitePage(location);
    const page = title && description ? { ...originalPage, title, description } : originalPage;
    const canonicalUrl = getCanonicalUrl(page);

    document.title = page.title;
    document.documentElement.lang = htmlLang;
    setMeta('meta[name="description"]', { name: "description", content: page.description });
    setMeta('meta[name="robots"]', {
      name: "robots",
      content: page.index
        ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        : "noindex, nofollow",
    });
    setMeta('meta[property="og:title"]', { property: "og:title", content: page.title });
    setMeta('meta[property="og:description"]', {
      property: "og:description",
      content: page.description,
    });
    setMeta('meta[property="og:site_name"]', { property: "og:site_name", content: "Memova" });
    setMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    setMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    setMeta('meta[property="og:image"]', { property: "og:image", content: SOCIAL_IMAGE });
    setMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let jsonLd = document.head.querySelector<HTMLScriptElement>("#memova-structured-data");
    if (!jsonLd) {
      jsonLd = document.createElement("script");
      jsonLd.id = "memova-structured-data";
      jsonLd.type = "application/ld+json";
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(getStructuredData(page, htmlLang));
  }, [location, title, description, htmlLang]);

  return null;
}
