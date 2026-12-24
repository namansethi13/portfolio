import { fetchProjects } from "../services/service";
import { useApiList } from "../hooks/useApiList";
import ListStatus from "./ListStatus";

export default function ProjectsSection() {
  const { items: projects, status } = useApiList(fetchProjects);

  return (
    <section id="projects" className="border-t border-line pt-12 pb-16 md:pt-16 md:pb-24">
      <h2 className="section-title mb-8 md:mb-10">Projects</h2>
      <ListStatus status={status} />
      <ul className="space-y-14 md:space-y-16">
        {projects.map((project) => {
          const image = project.image && (
            <img
              src={project.image}
              alt=""
              loading="lazy"
              className="aspect-[2/1] w-full rounded-sm border border-line bg-surface object-cover object-top opacity-85 group-hover:opacity-100 transition-opacity duration-200"
            />
          );
          return (
            <li key={project.id} className="group grid gap-x-10 gap-y-5 md:grid-cols-2 md:items-start">
              {/* The title is the link for keyboards and screen readers. */}
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                  {image}
                </a>
              ) : (
                <div>{image}</div>
              )}
              <div className="md:col-start-2">
                <h3 className="text-xl md:text-2xl font-medium leading-snug tracking-[-0.015em]">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-link">
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p className="mt-3 max-w-[60ch] text-secondary">{project.description}</p>
                <ul className="meta mt-4 flex flex-wrap gap-x-4 gap-y-1">
                  {project.tech_stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} GitHub`}
                    className="text-link mt-3 inline-block py-2 text-sm"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
