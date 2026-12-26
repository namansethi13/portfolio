import { useState } from "react";
import { useCopy } from "../hooks/useCopy";

const command = "ssh ssh.namansethi.is-a.dev";

const icon = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "size-4",
  "aria-hidden": true,
} as const;

// Points visitors to the terminal version of this portfolio: a tab that grows
// out of the line along the right edge of the window, and opens into a panel.
function SshPill() {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false); // at least once, so stop asking for attention
  const { copied, copy } = useCopy(command);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 left-0 z-[60] w-0.5 bg-signal" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 right-0 z-[60] w-0.5 bg-signal" />

      {/* Covers the line where it sits, so that the two borders join up. */}
      <aside aria-label="Terminal version" className="fixed top-1/2 right-0 z-[61] -translate-y-1/2">
        {open ? (
          <div className="w-[19rem] max-w-[calc(100vw-1rem)] rounded-l-2xl border-2 border-r-0 border-signal bg-surface p-4 text-sm">
            <div className="flex items-start justify-between gap-2">
              <p className="text-secondary">Think you got SSH? Try this on your terminal:</p>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="-mt-2 -mr-2 grid size-9 shrink-0 cursor-pointer place-items-center text-secondary transition-colors duration-150 hover:text-ink -outline-offset-2"
              >
                <svg {...icon}><path d="m4 4 8 8M12 4l-8 8" /></svg>
              </button>
            </div>
            <div className="relative mt-3">
              <input
                readOnly
                value={command}
                aria-label="SSH command"
                onFocus={(event) => event.target.select()}
                className="h-11 w-full rounded-lg border border-line bg-canvas pr-11 pl-3 font-mono text-xs text-ink"
              />
              <button
                type="button"
                aria-label="Copy command"
                title="Copy"
                onClick={copy}
                className="absolute inset-y-1 right-1 grid w-9 cursor-pointer place-items-center rounded-md text-secondary transition-colors duration-150 hover:bg-line hover:text-ink -outline-offset-2"
              >
                {copied ? (
                  <svg {...icon} className="size-4 text-signal"><path d="m3 8.5 3.5 3.5L13 4.5" /></svg>
                ) : (
                  <svg {...icon}>
                    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
                    <path d="M3.5 10.5h-.25a.75.75 0 0 1-.75-.75v-6.5c0-.4.35-.75.75-.75h6.5c.4 0 .75.35.75.75v.25" />
                  </svg>
                )}
              </button>
              <span role="status" className="sr-only">{copied && "Copied"}</span>
            </div>
          </div>
        ) : (
          <button
            type="button"
            aria-label="Open this portfolio in your terminal"
            onClick={() => {
              setOpen(true);
              setOpened(true);
            }}
            className={`${opened ? "" : "attention"} relative grid h-12 w-6 cursor-pointer place-items-center rounded-l-lg border-2 border-r-0 border-signal bg-surface font-mono text-[0.625rem] text-signal before:absolute before:-inset-y-2 before:-left-3 before:right-0 md:h-14 md:w-9 md:rounded-l-xl md:text-sm`}
          >
            &gt;_
          </button>
        )}
      </aside>
    </>
  );
}

export default SshPill;
