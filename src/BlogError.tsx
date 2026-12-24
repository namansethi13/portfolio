export default function BlogError() {
  return (
    <main className="page flex min-h-screen flex-col items-start justify-center py-16">
      <h1 className="text-4xl md:text-5xl font-medium tracking-[-0.03em]">Error</h1>
      <p className="mt-6 text-lg">Well, this is embarrassing. 😢</p>
      <p className="mt-2 text-secondary">It seems like something went wrong while fetching the blog posts.</p>
      <p className="text-secondary">Please try again later.</p>
      <a href="/" className="text-link mt-6 py-2 text-accent">Go Back Home</a>
    </main>
  );
}
