import { GitBranch, Link, Mail, Globe } from "lucide-react";

const links = [
  { icon: GitBranch, label: "GitHub", href: "https://github.com/LevyTaiyaanhu" },
  { icon: Link, label: "LinkedIn", href: "https://www.linkedin.com/in/levy-taiyaanhu-477290359" },
  { icon: Mail, label: "Email", href: "mailto:taiyaanhulevy@gmail.com" },
  { icon: Globe, label: "Resume", href: "/resume.pdf" },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-4">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.label === "Resume" ? "_self" : "_blank"}
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-sm text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all backdrop-blur-sm"
        >
          <link.icon className="w-4 h-4" />
          {link.label}
        </a>
      ))}
    </div>
  );
}
