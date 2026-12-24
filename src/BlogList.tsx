import { useLoaderData } from "react-router-dom";
import BlogCard from "./components/BlogCard"
import { Post } from "./services/service";

export default function BlogList() {
  const [error, posts] = useLoaderData() as [boolean, Post[] | null];

  return (
    <>
      <h1 className="text-4xl md:text-5xl font-medium leading-tight tracking-[-0.03em] mb-8 md:mb-12">Blog Posts By Me</h1>
      {error || !posts ? (
        <p className="text-secondary">Error loading posts</p>
      ) : posts.length === 0 ? (
        <p className="text-secondary">No posts available</p>
      ) : (
        <ul className="divide-y divide-line border-t border-line">
          {posts.map((post) => (
            <li key={post.id}>
              <BlogCard {...post} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
