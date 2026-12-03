export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-6">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-xs text-slate-500">
          PORTFOLIO &copy; {new Date().getFullYear()} Levy Taiyaanhu. All rights reserved.
        </div>
        <div className="flex gap-4">
          <a href="https://github.com/LevyTaiyaanhu" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/levy-taiyaanhu-477290359" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">
            LinkedIn
          </a>
          <a href="mailto:taiyaanhulevy@gmail.com" className="text-slate-500 hover:text-cyan-400 transition-colors text-sm">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
