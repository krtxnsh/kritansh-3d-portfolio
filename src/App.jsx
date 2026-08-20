import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import DesignGallery from "./components/DesignGallery";
import CreativeSkills from "./components/CreativeSkills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <div className="noise" />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <DesignGallery />
        <CreativeSkills />
        <Contact />
      </main>
    </>
  );
}
