import { ReactNode, useEffect, useState } from "react";

// Brings the page from blurred to sharp after the first client render (see .reveal in index.css).
export default function Reveal({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Two frames, so the blurred state is painted before the transition starts.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setReady(true));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return <div className="reveal" data-ready={ready}>{children}</div>;
}
