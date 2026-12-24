import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

const navLinks = [
  { name: "About me", href: "/#hero" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Education", href: "/#education" },
  { name: "Blog", href: "/blog" },
]

// The last linked section that has reached the upper part of the window.
function currentSection() {
  const { scrollY, innerHeight } = window
  if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) return "/#education"
  let current = "/#hero"
  for (const { href } of navLinks) {
    const section = document.getElementById(href.slice(2))
    if (section && section.getBoundingClientRect().top <= innerHeight * 0.35) current = href
  }
  return current
}

function Navbar() {
  const onBlog = useLocation().pathname.startsWith("/blog")
  const [section, setSection] = useState("/#hero")

  useEffect(() => {
    if (onBlog) return
    const update = () => setSection(currentSection())
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [onBlog])

  const current = onBlog ? "/blog" : section

  return (
    <nav className="sticky top-0 z-50 bg-canvas border-b border-line">
      <ul className="page flex justify-between sm:justify-start sm:gap-8 overflow-x-auto text-[0.8125rem] sm:text-sm">
        {navLinks.map(({ name, href }) => (
          <li key={href} className="shrink-0">
            <a
              href={href}
              aria-current={current === href ? (onBlog ? "page" : "location") : undefined}
              className="flex h-12 items-center border-b border-transparent text-secondary hover:text-ink aria-[current]:border-accent aria-[current]:text-ink transition-colors duration-150 -outline-offset-2"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar;
