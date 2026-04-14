import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import LoadingScreen from "./components/ui/LoadingScreen";
import CursorGlow from "./components/ui/CursorGlow";
import Navbar from "./components/ui/Navbar";
import SectionDivider from "./components/ui/SectionDivider";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Fitness from "./components/sections/Fitness";
import Contact from "./components/sections/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen
            key="loader"
            onComplete={() => setLoading(false)}
          />
        )}
      </AnimatePresence>

      {/* Cursor Glow (desktop only) */}
      <CursorGlow />

      {/* Main Content */}
      {!loading && (
        <div className="relative">
          <Navbar />

          <main>
            <Hero />
            <SectionDivider />
            <About />
            <SectionDivider />
            <Skills />
            <SectionDivider />
            <Projects />
            <SectionDivider />
            <Experience />
            <Fitness />
            <SectionDivider />
            <Contact />
          </main>
        </div>
      )}
    </>
  );
}