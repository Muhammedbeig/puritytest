import { NextResponse, type NextRequest } from "next/server";
import { QUIZ_INDEX } from "@/data/quiz-index";

const CAMPUS_PATHS = new Set(
  Object.values(QUIZ_INDEX)
    .map((q) => q.path)
    .filter((p) => p.startsWith("/college/"))
);

/**
 * Campus pages are prerendered from generateStaticParams. Unknown slugs are rejected here,
 * before streaming starts, so they return a real HTTP 404 instead of a streamed soft 404.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (!CAMPUS_PATHS.has(normalized)) {
    return NextResponse.rewrite(new URL("/__not-found__", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/college/:slug+",
};
