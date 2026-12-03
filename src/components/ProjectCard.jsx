import { motion } from "motion/react";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative flex flex-col rounded-3xl bg-slate-900 border border-slate-700/60 overflow-hidden transition-all duration-300 hover:border-cyan-500/50"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
        <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-600 text-xs font-medium text-cyan-400">
          {project.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <p className="mt-2 text-slate-400 text-sm leading-relaxed">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-600 text-xs text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
