import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { ProblemSolving } from "@/components/ProblemSolving";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <section id="about">
          <Projects />
        </section>
        <Skills />
        <Experience />
        <ProblemSolving />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
