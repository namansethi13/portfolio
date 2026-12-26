import { useEffect, useState } from "react";

// Copies text, and reports for a while that it did.
export function useCopy(text: string, resetAfter = 2000) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), resetAfter);
    return () => clearTimeout(timer);
  }, [copied, resetAfter]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Blocked by the browser. The text can still be selected by hand.
    }
  };

  return { copied, copy };
}
