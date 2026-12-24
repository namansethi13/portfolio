interface CTAProps {
  text: string
  href: string
  className?: string
}

function CTA({ text, href, className = "" }: CTAProps) {
  return (
    <a
      href={href}
      className={`inline-block py-2 text-accent underline decoration-1 underline-offset-[0.3em] decoration-accent/40 hover:decoration-accent transition-colors duration-150 ${className}`}
    >
      {text}
    </a>
  )
}

export default CTA
