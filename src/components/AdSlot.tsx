"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * AdSense slot with a fixed reserved height so it never shifts layout (CLS = 0).
 * Renders nothing unless NEXT_PUBLIC_ADSENSE_CLIENT and a slot id are configured.
 * Blueprint rule: never place a slot above question #1 or beside the explicit half of the quiz.
 */
export function AdSlot({ slot, minHeight = 280 }: { slot?: string; minHeight?: number }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const pushed = useRef(false);

  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blockers */
    }
  }, [client, slot]);

  if (!client || !slot) return null;
  return (
    <aside aria-label="Advertisement" className="w-full overflow-hidden" style={{ minHeight }}>
      <span className="block font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider mb-1">
        Advertisement
      </span>
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: minHeight - 20 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
