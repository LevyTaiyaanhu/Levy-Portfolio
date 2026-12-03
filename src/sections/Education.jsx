import { motion } from "motion/react";
import { educationData } from "../data/educationData";
import ProfileImage from "../components/ProfileImage";
import SectionHeading from "../components/SectionHeading";

const educationImage = "/images/profile/education.jpeg";

export default function Education() {
  return (
    <section id="education" className="pt-20 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start">
          <div className="w-full lg:w-1/3 flex-shrink-0 flex justify-center lg:justify-start">
            <ProfileImage
              src={educationImage}
              alt="Graduate"
              size="large"
              className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-cover object-top"
            />
          </div>
          <div className="flex-grow space-y-8">
            <SectionHeading number="1." title="Education." />
            {educationData.map((edu) => (
              <motion.div
                key={edu.id}
                whileHover={{ x: 5 }}
                className="flex gap-4 rounded-3xl bg-slate-900 border border-slate-700/60 p-5 hover:border-cyan-500/50 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-800 border border-slate-600 flex items-center justify-center text-cyan-400 font-bold">
                  {edu.id}
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-white">{edu.degree}</h3>
                  <p className="text-cyan-400 text-sm">{edu.school}</p>
                  <p className="text-xs text-slate-500 mt-1">{edu.period}</p>
                  <p className="mt-2 text-slate-400 text-sm leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}