import { useEffect, useState } from "react";

const command = "ssh ssh.namansethi.is-a.dev";
const dismissedKey = "ssh-pill-dismissed";

// Storage can throw when the browser blocks site data.
function wasDismissed() {
  try {
    return localStorage.getItem(dismissedKey) !== null;
  } catch {
    return false;
  }
}

// Points visitors to the terminal version of this portfolio. Hidden on phones,
// which rarely have a terminal.
function SshPill() {
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  if (dismissed) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
    } catch {
      // The command is still there to select by hand.
    }
  };

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(dismissedKey, "1");
    } catch {
      // It comes back on the next visit.
    }
  };

  return (
    <aside
      aria-label="Terminal version"
      className="fixed right-6 bottom-6 z-40 hidden md:block rounded-2xl border border-line bg-surface py-3 pr-10 pl-4 text-sm"
    >
      <p className="text-secondary">Think you got SSH? Try this on your terminal:</p>
      <div className="mt-1 flex items-baseline justify-between gap-4">
        <code className="font-mono text-[0.8125rem] text-accent select-all">{command}</code>
        <button type="button" onClick={copy} className="text-link cursor-pointer text-secondary">
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={dismiss}
        className="absolute top-1.5 right-1.5 grid size-8 cursor-pointer place-items-center text-secondary transition-colors duration-150 hover:text-ink -outline-offset-2"
      >
        ×
      </button>
    </aside>
  );
}

export default SshPill;
