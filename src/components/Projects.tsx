import {faGithub} from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { fetchProjects } from "../services/service";
import { useApiList } from "../hooks/useApiList";
import ListStatus from "./ListStatus";

  
  export default function ProjectsSection() {
    const { items: projects, status } = useApiList(fetchProjects);

    return (
        <div className="w-full h-full  " id="projects">
      <div className="mt-16 w-full max-w-4xl mx-auto px-6 ">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">Projects</h2>
        <ListStatus status={status} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative bg-black p-4 rounded-lg shadow-lg transform hover:scale-105 transition duration-300 overflow-hidden group"
            >
              <div className="relative w-full h-40 md:h-48 rounded-lg overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"  
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-4xl text-white" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl md:text-2xl font-semibold text-white">{project.name} {project.github_url && ( 
                  <button onClick={(e) => {
                    e.preventDefault();
                    window.open(project.github_url, "_blank");
                  }} className="float-right">
                   <FontAwesomeIcon icon={faGithub} className="text-3xl text-light cursor-pointer" />
                  </button>
                )}</h3>
                <p className="text-gray-300 mt-2">{project.description}</p>
                <div className="flex flex-wrap mt-4">
                  {project.tech_stack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm mr-2 mb-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      </div>
    );
  }
