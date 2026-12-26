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

// Points visitors to the terminal version of this portfolio. It sits in the
// margin beside the page. Where the margin is too narrow for it, a small tab
// opens it instead. Hidden on phones, which rarely have a terminal.
function SshPill() {
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [open, setOpen] = useState(false);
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
    <aside aria-label="Terminal version" className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 md:block">
      {!open && (
        <button
          type="button"
          aria-label="Open this portfolio in your terminal"
          onClick={() => setOpen(true)}
          className="attention grid h-12 w-9 cursor-pointer place-items-center rounded-l-xl border border-r-0 border-signal bg-surface font-mono text-sm text-signal min-[90rem]:hidden"
        >
          &gt;_
        </button>
      )}
      <div
        className={`relative mr-2 w-40 rounded-2xl border border-signal bg-surface p-3 text-[0.8125rem] leading-snug ${
          open ? "" : "attention hidden min-[90rem]:block"
        }`}
      >
        <p className="pr-5 text-secondary">Think you got SSH? Try this on your terminal:</p>
        <code className="mt-2 block font-mono text-xs leading-normal text-ink select-all">
          ssh ssh.namansethi<wbr />.is-a.dev
        </code>
        <button type="button" onClick={copy} className="text-link mt-2 cursor-pointer text-secondary">
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
        <button
          type="button"
          aria-label="Dismiss"
          onClick={dismiss}
          className="absolute top-1 right-1 grid size-8 cursor-pointer place-items-center text-secondary transition-colors duration-150 hover:text-ink -outline-offset-2"
        >
          ×
        </button>
      </div>
    </aside>
  );
}

export default SshPill;
