import { About } from "@/components/About";
import { Arts } from "@/components/Arts";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Arts />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
