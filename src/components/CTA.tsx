import { useCopy } from "../hooks/useCopy";

interface CTAProps {
  text: string
  email: string
  centered?: boolean
}

// Opens the visitor's mail app. Browsers do nothing, silently, when there isn't
// one, so the address is also copied and shown.
function CTA({ text, email, centered = false }: CTAProps) {
  const { copied, copy } = useCopy(email, 6000);

  return (
    <div className={`relative w-fit ${centered ? "mx-auto" : ""}`}>
      <a
        href={`mailto:${email}`}
        onClick={copy}
        className="inline-flex h-13 items-center rounded-full bg-accent px-8 text-lg font-medium text-canvas transition-colors duration-150 hover:bg-ink"
      >
        {text}
      </a>
      <p role="status" className={`absolute top-full mt-2 text-sm whitespace-nowrap text-secondary ${centered ? "left-1/2 -translate-x-1/2" : "left-0"}`}>
        {copied && `Copied ${email}`}
      </p>
    </div>
  )
}

export default CTA
