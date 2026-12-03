import { skillsData } from "../data/skillsData";
import SectionHeading from "../components/SectionHeading";
import SkillBar from "../components/SkillBar";

export default function TechnicalSkills() {
  return (
    <section id="skills" className="pt-20 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading number="4." title="Technical Skills" />
        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {skillsData.slice(0, 4).map((skill) => (
              <SkillBar key={skill.name} skill={skill} />
            ))}
          </div>
          <div className="space-y-6">
            {skillsData.slice(4).map((skill) => (
              <SkillBar key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
