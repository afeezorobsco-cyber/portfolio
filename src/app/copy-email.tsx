"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="glass rounded-full px-5 py-3 text-sm font-medium transition-colors hover:border-cyan/60"
      aria-live="polite"
    >
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
