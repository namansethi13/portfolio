import { fetchEducation } from "../services/service";
import { useApiList } from "../hooks/useApiList";
import ListStatus from "./ListStatus";

  
  export default function Education() {
    const { items: education, status } = useApiList(fetchEducation);

    return (
        <div className="bg-gradient-to-r w-full h-full  overflow-hidden " id="education">
      <div className="mt-16 w-full max-w-4xl mx-auto px-6 ">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">Education</h2>
        <ListStatus status={status} />
        <div className="space-y-6">
          {education.map((edu) => (
            <div key={edu.id} className="bg-black p-6 rounded-lg shadow-lg">
              <h3 className="text-xl md:text-2xl font-semibold text-highlight">{edu.degree}</h3>
              <p className="text-gray-300 mt-1">{edu.institution}</p>
              {edu.cgpa && <p className="text-gray-300 mt-1">CGPA: {edu.cgpa}</p>}
              <p className="text-gray-400 mt-1">{edu.period}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
    );
  }