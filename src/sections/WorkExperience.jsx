import { motion } from "motion/react";
import { experienceData } from "../data/experienceData";
import SectionHeading from "../components/SectionHeading";

export default function WorkExperience() {
  return (
    <section id="experience" className="pt-20 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="5." title="Work Experience" />
        <div className="mt-10 space-y-6">
          {experienceData.map((job) => (
            <motion.div
              key={job.id}
              whileHover={{ x: 5 }}
              className="flex flex-col rounded-3xl bg-slate-900 border border-slate-700/60 p-6 hover:border-cyan-500/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-white">{job.role}</h3>
                  <p className="text-sm text-cyan-400">{job.company}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{job.period}</span>
                  <span className="w-px h-3 bg-slate-600 mx-1 hidden md:block" />
                  <span>{job.type}</span>
                </div>
              </div>
              <p className="mt-4 text-slate-400 text-sm leading-relaxed">
                {job.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
