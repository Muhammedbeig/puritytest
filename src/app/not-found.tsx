import Link from "next/link";
import { Masthead } from "@/components/Content";
import { btn } from "@/components/quiz/ui";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found - Real Rice Purity Test",
  description: "This page does not exist. Take the Rice Purity Test or read what your score means.",
};

export default function NotFound() {
  return (
    <main id="main" className="flex-1">
      <Masthead eyebrow="Error 404" title="This page lost its purity" intro="We could not find what you were looking for. It may have moved." />
      <div className="max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg py-gutter-xl flex flex-wrap gap-3">
        <Link href="/" className={btn.primary}>
          Take the Rice Purity Test
        </Link>
        <Link href="/score-meaning/" className={btn.secondary}>
          Score Meaning
        </Link>
      </div>
    </main>
  );
}
