import { useEffect } from "react";

// Sections fill in after their API calls, which moves the target of links like /#projects.
// Keeps that target in place while the page grows, until the visitor scrolls or clicks.
export function useHashTarget() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;

    const observer = new ResizeObserver(() => target.scrollIntoView({ behavior: "instant" }));
    const stop = () => observer.disconnect();
    const events = ["wheel", "touchstart", "pointerdown", "keydown"];

    observer.observe(document.body);
    events.forEach((event) => window.addEventListener(event, stop, { passive: true }));
    const timer = setTimeout(stop, 5000);

    return () => {
      stop();
      clearTimeout(timer);
      events.forEach((event) => window.removeEventListener(event, stop));
    };
  }, []);
}
