export default function SkillBar({ skill }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-sm">
        <span className="text-slate-300">{skill.name}</span>
        <span className="text-cyan-400 font-medium">{skill.level}%</span>
      </div>
      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.6)]"
          style={{ width: `${skill.level}%` }}
        />
      </div>
    </div>
  );
}
