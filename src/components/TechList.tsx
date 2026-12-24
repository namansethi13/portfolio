import { fetchTechnologies } from "../services/service";
import { useApiList } from "../hooks/useApiList";
import ListStatus from "./ListStatus";

export default function TechList() {
  const { items: techs, status } = useApiList(fetchTechnologies);

  return (
    <section id="technologies" className="grid gap-x-10 gap-y-6 lg:grid-cols-[1fr_2fr] border-t border-line py-12 md:py-16">
      <h2 className="section-title">Technologies</h2>
      <div>
        <ListStatus status={status} />
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-3">
          {techs.map((tech) => (
            <li key={tech.id}>{tech.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
