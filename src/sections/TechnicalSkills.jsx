import { skillsData } from "../data/skillsData";
import SectionHeading from "../components/SectionHeading";
import SkillBar from "../components/SkillBar";

export default function TechnicalSkills() {
  const midpoint = Math.ceil(skillsData.length / 2);
  const leftColumnSkills = skillsData.slice(0, midpoint);
  const rightColumnSkills = skillsData.slice(midpoint);

  return (
    <section id="skills" className="pt-20 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="4." title="Technical Skills" />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 items-start">
          <div className="space-y-6">
            {leftColumnSkills.map((skill) => (
              <SkillBar key={skill.name} skill={skill} />
            ))}
          </div>
          <div className="space-y-6">
            {rightColumnSkills.map((skill) => (
              <SkillBar key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}