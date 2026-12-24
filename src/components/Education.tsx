import { fetchEducation } from "../services/service";
import { useApiList } from "../hooks/useApiList";
import ListStatus from "./ListStatus";

export default function Education() {
  const { items: education, status } = useApiList(fetchEducation);

  return (
    <section id="education" className="grid gap-x-10 gap-y-8 lg:grid-cols-[1fr_2fr] border-t border-line pt-12 pb-16 md:pt-16 md:pb-24">
      <h2 className="section-title">Education</h2>
      <div>
        <ListStatus status={status} />
        <ul className="space-y-10">
          {education.map((edu) => (
            <li key={edu.id}>
              <h3 className="text-lg font-medium leading-snug">{edu.degree}</h3>
              <p className="text-secondary">{edu.institution}</p>
              <p className="meta mt-2 flex flex-wrap gap-x-6">
                <span>{edu.period}</span>
                {edu.cgpa && <span>CGPA: {edu.cgpa}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
