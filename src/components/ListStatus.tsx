export default function ListStatus({ status }: { status: "loading" | "error" | "ready" }) {
  if (status === "ready") return null;
  return (
    <p className="text-secondary" role="status">
      {status === "loading" ? "Loading..." : "Couldn't load this section. Please try again later."}
    </p>
  );
}
