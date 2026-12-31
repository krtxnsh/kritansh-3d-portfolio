import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Background from "./components/Background";
import Projects from "./components/Projects";
import DesignGallery from "./components/DesignGallery";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  useEffect(() => {
    // Deep links may resolve before React mounts the section elements.
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <Background/>
        <Projects/>
        <DesignGallery/>
        <About/>
      </main>
      <Contact/>
    </>
  );
}
