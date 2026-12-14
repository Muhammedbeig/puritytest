"use client";

import { useState } from "react";
import { clearAllLocalData } from "@/lib/storage";
import { btn } from "./quiz/ui";

export function ClearDataButton() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={btn.secondary}
      onClick={() => {
        clearAllLocalData();
        setDone(true);
      }}
    >
      {done ? "All local data cleared" : "Clear everything this site saved in my browser"}
    </button>
  );
}
