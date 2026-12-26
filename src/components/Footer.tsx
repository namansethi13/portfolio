import { contactEmail } from "../contact";

export default function Footer() {
  return (
    <footer className="border-t border-line text-sm text-secondary">
      <div className="page flex flex-col items-center gap-2 py-6 text-center">
        <div className="flex justify-center gap-6">
          <a href="https://linkedin.com/in/namansethi13" target="_blank" rel="noopener noreferrer" className="text-link py-2.5">LinkedIn</a>
          <a href="https://github.com/namansethi13" target="_blank" rel="noopener noreferrer" className="text-link py-2.5">GitHub</a>
          <a href={`mailto:${contactEmail}`} className="text-link py-2.5">Email</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Naman Sethi. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
