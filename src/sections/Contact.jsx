import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { personalData } from "../data/personalData";

export default function Contact() {
  return (
    <section id="contact" className="pt-20 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-white tracking-tight">Let&apos;s Connect.</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              I&apos;m currently open to new opportunities and always happy to discuss
              exciting projects. Feel free to reach out through any of the channels below.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: personalData.email,
                  href: `mailto:${personalData.email}`,
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+263 718 326 962 / +263 788 780 412",
                  href: "tel:+263718326962",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Remote / Worldwide",
                  href: "#",
                },
              ].map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="flex items-center gap-4 rounded-2xl bg-slate-900 border border-slate-700 p-4 hover:border-cyan-500/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-600 flex items-center justify-center text-cyan-400">
                    <contact.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">{contact.label}</p>
                    <p className="text-sm font-medium text-white">{contact.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="rounded-3xl bg-slate-900 border border-slate-700/60 p-8 shadow-[0_0_30px_rgba(6,182,212,0.1)]">
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    placeholder="Project inquiry"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-cyan-500 text-slate-900 font-semibold hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                >
                  Send Message <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
