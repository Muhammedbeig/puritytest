import type { Metadata } from "next";
import { SITE, type PageEntry } from "@/data/site";

export function ogImageUrl(title: string, subtitle?: string) {
  const p = new URLSearchParams({ title });
  if (subtitle) p.set("sub", subtitle);
  return `/og/?${p.toString()}`;
}

export function pageMeta(page: PageEntry, opts: { ogTitle?: string; ogSub?: string; type?: "website" | "article" } = {}): Metadata {
  const image = ogImageUrl(opts.ogTitle ?? page.title.split(" - ")[0], opts.ogSub);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: SITE.name,
      type: opts.type ?? "website",
      images: [{ url: image, width: 1200, height: 630, alt: page.title }],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image] },
  };
}
