export default function Footer() {
  return (
    <footer className="border-t border-line text-sm text-secondary">
      <div className="page flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Naman Sethi. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="https://linkedin.com/in/namansethi13" target="_blank" rel="noopener noreferrer" className="text-link py-2.5">LinkedIn</a>
          <a href="https://github.com/namansethi13" target="_blank" rel="noopener noreferrer" className="text-link py-2.5">GitHub</a>
          <a href="mailto:namansethi1328@gmail.com" className="text-link py-2.5">Email</a>
        </div>
      </div>
    </footer>
  );
}
