import { useEffect } from "react";
import seo from "../seo.json";

export const SITE_URL = "https://www.hindled.in";

export interface MetaProps {
  title: string;
  description?: string;
}

export function useMeta(fallback: MetaProps) {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  // seo.json is shared with scripts/prerender.mjs, so both always agree.
  const { title, description }: MetaProps = (seo as Record<string, MetaProps>)[path] ?? fallback;

  useEffect(() => {
    document.title = title;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + path);
  }, [title, description, path]);
}
