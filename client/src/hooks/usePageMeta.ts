import { useEffect } from "react";

const SITE = "Global Women Rising";
const BASE_URL = "https://globalwomenrising.org";
const DEFAULT_IMAGE = `${BASE_URL}/assets/og-image.png`;

interface PageMeta {
  title: string;
  description?: string;
  image?: string;
  path?: string;
  type?: "website" | "article";
}

function setMeta(selector: string, attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Per-page document title, description, canonical and social cards.
 * The site is a single-page app, so this is what search engines and
 * link previews actually read once the route resolves.
 */
export function usePageMeta({ title, description, image, path, type = "website" }: PageMeta) {
  useEffect(() => {
    const fullTitle = title.includes(SITE) ? title : `${title} — ${SITE}`;
    const desc =
      description ??
      "Global Women Rising is an international community of visionary women leaders, changemakers, and philanthropists accelerating gender equality through collective giving, mentorship, and advocacy.";
    const url = `${BASE_URL}${path ?? window.location.pathname}`;
    const ogImage = image ? (image.startsWith("http") ? image : `${BASE_URL}${image}`) : DEFAULT_IMAGE;

    document.title = fullTitle;

    setMeta('meta[name="description"]', "name", "description", desc);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta('meta[property="og:description"]', "property", "og:description", desc);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:image"]', "property", "og:image", ogImage);
    setMeta('meta[property="og:type"]', "property", "og:type", type);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", desc);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

    setLink("canonical", url);
  }, [title, description, image, path, type]);
}

export default usePageMeta;
