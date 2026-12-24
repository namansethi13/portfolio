import { fetchExperience } from "../services/service";
import { useApiList } from "../hooks/useApiList";
import ListStatus from "./ListStatus";

export default function Experience() {
  const { items: experiences, status } = useApiList(fetchExperience);

  return (
    <section id="experience" className="border-t border-line pt-12 pb-16 md:pt-16 md:pb-24">
      <h2 className="section-title mb-8 md:mb-10">Experience</h2>
      <ListStatus status={status} />
      <ol className="divide-y divide-line">
        {experiences.map((exp) => (
          <li key={exp.id} className="grid gap-x-10 gap-y-4 py-8 first:pt-0 last:pb-0 md:grid-cols-2 lg:grid-cols-[1fr_2fr]">
            <div>
              <h3 className="text-lg font-medium leading-snug">{exp.role}</h3>
              <p className="text-secondary">{exp.company}</p>
              <p className="meta mt-2">{exp.period}</p>
            </div>
            <div className="max-w-[64ch] space-y-3 text-secondary">
              {exp.description.map((desc, i) => (
                <p key={i}>{desc}</p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
