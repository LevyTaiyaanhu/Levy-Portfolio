import { personalData } from "../data/personalData";
import ProfileImage from "../components/ProfileImage";
import SectionHeading from "../components/SectionHeading";
const aboutImage = "/images/profile/about.pic.jpeg";

export default function About() {
  return (
    <section id="about" className="pt-20 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              number="3."
              title="More About Me"
              subtitle="I&apos;m passionate about creating digital experiences that solve real problems. With a focus on clean code, performance, and user-centered design, I strive to build applications that make a difference."
            />
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { label: "Projects", value: "20+" },
                { label: "Years Exp.", value: "3+" },
                { label: "Clients", value: "15+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl bg-slate-900 border border-slate-700/60 p-5 text-center"
                >
                  <span className="block text-2xl font-bold text-cyan-400">
                    {stat.value}
                  </span>
                  <span className="block text-xs text-slate-500 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center">
           <div className="relative mx-auto flex w-fit items-center justify-center">
  <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-25 blur-md animate-pulse" />
  <ProfileImage
    src={aboutImage}
    alt={personalData.name}
    size="large"
    className="relative mx-auto h-56 w-56 rounded-full object-cover object-top md:h-72 md:w-72"
  />
</div>
          
          </div>
        </div>
      </div>
    </section>
  );
}
