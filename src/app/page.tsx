import NetworkBackground from "@/components/NetworkBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Research from "@/components/Research";
// import Leadership from "@/components/Leadership";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen relative text-slate-300 selection:bg-purple-500/30 selection:text-purple-200 overflow-hidden">
      <NetworkBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Achievements />
        <Research />
        {/* <Leadership /> */}
        <Contact />
      </main>
    </div>
  );
}
