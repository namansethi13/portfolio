import { useLoaderData } from "react-router-dom";
import DOMPurify from 'dompurify';
import { getMediaUrl, PostDetail, Section } from "./services/service";

// Posts mix plain line breaks, <br> and block tags. Turns <br> into a paragraph break and drops
// the whitespace around block tags, so that .prose-post can show the remaining line breaks as is.
function formatContent(content: string) {
  const html = content
    .replace(/\r\n?/g, "\n")
    .replace(/\s*<br\s*\/?>\s*/gi, "\n\n")
    .replace(/\s*(<\/?(?:ul|ol|li|p|div|blockquote|pre|h[1-6])\b[^>]*>)\s*/gi, "$1");
  return DOMPurify.sanitize(html);
}

function PostSection({ section }: { section: Section }) {
  const title = section.section_title && (
    <h2 className="mb-4 text-2xl font-medium leading-snug tracking-[-0.02em]">{section.section_title}</h2>
  );

  switch (section.section_type) {
    case "image":
      return (
        <div className="max-w-4xl">
          {title}
          {section.image && (
            <img
              src={getMediaUrl(section.image)}
              alt={section.alt_text || section.section_title || ""}
              className="h-auto max-w-full rounded-sm border border-line"
            />
          )}
        </div>
      );
    case "raw_content":
      return (
        <div className="max-w-[44rem]">
          {title}
          <div className="prose-post" dangerouslySetInnerHTML={{ __html: formatContent(section.content ?? "") }} />
        </div>
      );
    case "title":
      return title;
    case "footer":
      return (
        <footer className="max-w-[44rem] whitespace-pre-line border-t border-line pt-8 text-secondary">
          {section.content}
        </footer>
      );
    default:
      return null;
  }
}

export default function BlogPost() {
  const [error, post] = useLoaderData() as [boolean, PostDetail | null];

  if (error || !post) return <p className="text-secondary">Error loading post</p>;

  const sections = [...post.sections].sort((a, b) => a.order - b.order);

  return (
    <article>
      <h1 className="mb-10 md:mb-14 max-w-4xl text-3xl md:text-5xl font-medium leading-[1.12] tracking-[-0.03em]">{post.title}</h1>
      <div className="space-y-10 md:space-y-12">
        {sections.map((section) => (
          <PostSection key={section.id} section={section} />
        ))}
      </div>
    </article>
  );
}
