import { PAGES, SITE, type SitemapGroup } from "@/data/site";
import { CAMPUSES } from "@/data/quizzes/campus";

const LASTMOD = SITE.lastReviewed;

interface Url {
  loc: string;
  priority: number;
  changefreq: string;
}

export function urlsFor(group: SitemapGroup): Url[] {
  const urls: Url[] = Object.values(PAGES)
    .filter((p) => p.group === group)
    .map((p) => ({ loc: `${SITE.url}${p.path}`, priority: p.priority, changefreq: p.changeFrequency }));
  if (group === "colleges") {
    for (const c of CAMPUSES) urls.push({ loc: `${SITE.url}/college/${c.slug}/`, priority: 0.6, changefreq: "monthly" });
  }
  return urls;
}

export function urlsetXml(urls: Url[]) {
  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority.toFixed(1)}</priority>\n  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function sitemapIndexXml() {
  const maps = ["sitemap-core.xml", "sitemap-guides.xml", "sitemap-colleges.xml"];
  const body = maps
    .map((m) => `  <sitemap>\n    <loc>${SITE.url}/${m}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </sitemap>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}

export const xmlResponse = (xml: string) =>
  new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
