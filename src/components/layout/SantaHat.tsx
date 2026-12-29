"use client";

import { useEffect, useState } from "react";

const HAT_ENDS_AT = Date.parse("2027-01-31T23:59:59+05:30");

/**
 * A Santa hat on the logo's top-left corner until the end of January 2027 (IST). Checked in the
 * visitor's browser, so it goes away by itself without a deploy.
 */
export function SantaHat({ className }: { className?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(Date.now() < HAT_ENDS_AT), []);
  if (!on) return null;
  return (
    <svg
      viewBox="0 0 64 52"
      aria-hidden="true"
      className={className}
      style={{ position: "absolute", pointerEvents: "none", transform: "rotate(-18deg)" }}
    >
      <path d="M8 40 C14 20 28 6 46 8 C52 9 56 14 58 22 C50 18 42 20 38 30 L34 40 Z" fill="#d62828" />
      <path d="M46 8 C52 9 56 14 58 22 C54 20 50 20 47 22 Z" fill="#a4161a" />
      <rect x="4" y="36" width="36" height="12" rx="6" fill="#ffffff" stroke="rgba(0,0,0,0.14)" strokeWidth="1.5" />
      <circle cx="58" cy="25" r="6" fill="#ffffff" stroke="rgba(0,0,0,0.14)" strokeWidth="1.5" />
    </svg>
  );
}
