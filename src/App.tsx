import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { FeaturedProjects, OtherProjects } from "./sections/Projects";
import { Achievements } from "./sections/Achievements";
import { TechnicalSkills } from "./sections/TechnicalSkills";
import { Contact } from "./sections/Contact";
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <FeaturedProjects />
        <Achievements />
        <TechnicalSkills />
        <OtherProjects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
