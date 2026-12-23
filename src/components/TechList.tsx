import { fetchTechnologies } from "../services/service";
import { useApiList } from "../hooks/useApiList";
import ListStatus from "./ListStatus";

export default function TechList() {
  const { items: techs, status } = useApiList(fetchTechnologies);

  return (
    <div className="relative w-full py-16" id="technologies">
      <div className="w-full max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">Technologies</h2>
        <ListStatus status={status} />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {techs.map((tech) => (
            <div
              key={tech.id}
              className="flex flex-col items-center justify-center p-6 bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-xl hover:bg-gray-900/70 hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 mb-4 flex items-center justify-center">
                <img
                  src={tech.logo_url || "/placeholder.svg"}
                  alt={tech.name}
                  className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-white text-sm md:text-base font-medium text-center leading-tight">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

  );
}
  