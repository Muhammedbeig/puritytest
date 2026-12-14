import { urlsFor, urlsetXml, xmlResponse } from "@/lib/sitemap";

export function GET() {
  return xmlResponse(urlsetXml(urlsFor("colleges")));
}
