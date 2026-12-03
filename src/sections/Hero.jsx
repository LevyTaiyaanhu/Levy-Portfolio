import { motion } from "motion/react";
import { Download } from "lucide-react";
import { personalData } from "../data/personalData";

const profileImage = "/images/profile/profile.pic.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-32 pb-20 md:grid-cols-2"
    >
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold md:text-5xl">
          Hi, I&apos;m{" "}
          <span className="text-accent">{personalData.name.split(" ")[0]}</span>{" "}
          <span className="inline-block origin-bottom-right animate-pulse">
            👋
          </span>
        </h1>
        <p className="mt-4 max-w-md text-xs leading-relaxed text-text-secondary">
          {personalData.tagline}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-md bg-accent px-5 py-2.5 text-xs font-semibold text-bg-primary transition hover:bg-accent-hover"
          >
            Hire Me
          </a>
          <a
            href={personalData.resume}
            download
            className="flex items-center gap-2 rounded-md border border-accent/60 px-5 py-2.5 text-xs font-semibold text-accent transition hover:bg-accent/10"
          >
            <Download size={14} /> Download Resume
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center md:justify-end"
      >
        <div className="flex h-64 w-64 items-center justify-center overflow-hidden rounded-full shadow-[0_0_60px_rgb(10_180_214/0.35)] ring-4 ring-accent/30 sm:h-72 sm:w-72 lg:h-80 lg:w-80">
          <img
            src={profileImage}
            alt="Full portrait"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </motion.div>
    </section>
  );
}