import { getMediaUrl, Post } from "../services/service";

export default function BlogCard({ title, description, created_date, thumbnail, url }: Post) {
  return (
    <a
      href={"/blog/" + url}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid gap-x-10 gap-y-5 py-8 md:grid-cols-[2fr_1fr] md:items-start"
    >
      <div>
        <h2 className="text-xl md:text-2xl font-medium leading-snug tracking-[-0.015em] group-hover:text-accent transition-colors duration-150">
          {title}
        </h2>
        <p className="mt-3 max-w-[64ch] text-secondary">{description}</p>
        <time dateTime={created_date} className="meta mt-4 block">{created_date}</time>
      </div>
      {thumbnail && (
        <img
          src={getMediaUrl(thumbnail)}
          alt=""
          className="h-auto w-full rounded-sm border border-line opacity-85 group-hover:opacity-100 transition-opacity duration-200"
        />
      )}
    </a>
  )
}
