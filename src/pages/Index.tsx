import { Navigation } from '@/components/Navigation';
import { FloatingElements } from '@/components/FloatingElements';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Hobbies } from '@/components/sections/Hobbies';
import { Projects } from '@/components/sections/Projects';
import { Publications } from '@/components/sections/Publications';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

const Index = () => {
  return (
    <main className="min-h-screen bg-background relative">
      <FloatingElements />
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Hobbies />
      <Projects />
      <Publications />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
