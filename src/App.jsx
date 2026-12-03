import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import About from "./sections/About";
import TechnicalSkills from "./sections/TechnicalSkills";
import WorkExperience from "./sections/WorkExperience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { ThemeProvider } from "./context/ThemeContext.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <div className="p-2 md:p-4">
        <div className="glow-border min-h-screen rounded-2xl bg-bg-primary text-text-primary">
          <Navbar />
          <Hero />
          <Education />
          <Certifications />
          <About />
          <TechnicalSkills />
          <WorkExperience />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}