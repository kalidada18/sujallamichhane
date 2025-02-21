
import { useEffect } from "react";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Tools } from "@/components/Tools";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Projects } from "@/components/Projects";
import { WorkWithMe } from "@/components/WorkWithMe";
import { HireMe } from "@/components/HireMe";
import { Footer } from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    document.title = "Sujal Lamichhane | Cybersecurity Expert";
  }, []);

  return (
    <div className="bg-[#0A1020] min-h-screen">
      <Hero />
      <Skills />
      <Tools />
      <Projects />
      <Education />
      <Certifications />
      <WorkWithMe />
      <HireMe />
      <Footer />
    </div>
  );
};

export default Index;
