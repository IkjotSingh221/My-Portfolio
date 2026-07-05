import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AmbientBackground from "@/components/AmbientBackground";
import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a id="top" className="sr-only">
        Top
      </a>
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-5xl px-6">
        <Hero />
        <Experience />
        <Projects />
        <Achievements />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
