import { motion } from "motion/react";
import { certificationsData } from "../data/certificationsData";
import SectionHeading from "../components/SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="pt-20 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/3">
            <SectionHeading number="2." title="Certifications." />
          </div>
          <div className="flex-grow">
            <div className="grid md:grid-cols-3 gap-6">
              {certificationsData.map((cert) => (
                <motion.div
                  key={cert.id}
                  whileHover={{ y: -5 }}
                  className="flex flex-col rounded-3xl bg-slate-900 border border-slate-700/60 p-6 hover:border-cyan-500/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-slate-800 border border-slate-600 flex items-center justify-center text-cyan-400 font-bold">
                      {cert.id}
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-white">{cert.title}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{cert.issuer}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <span>{cert.period}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-600">
                      {cert.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
