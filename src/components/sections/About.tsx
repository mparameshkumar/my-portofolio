import { AnimatedSection } from '@/components/AnimatedSection';
import { GraduationCap, MapPin, Trophy } from 'lucide-react';
import profileImage1 from '@/assets/profile-1.jfif';
import profileImage2 from '@/assets/profile-2.jfif';

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-subtle relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/[0.03] rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="section-container relative z-10">
        <AnimatedSection>
          <h2 className="heading-lg text-center mb-4">About Me</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Engineer. Researcher. Problem Solver.
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          {/* Profile photos */}
          <AnimatedSection delay={50} animation="scale-in" className="mb-12">
            <div className="flex justify-center gap-6">
              <div className="relative group">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-border/50 shadow-elevated transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2">
                  <img 
                    src={profileImage1} 
                    alt="Matam Paramesh Kumar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-2 rounded-3xl bg-primary/10 -z-10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="relative group -mt-4">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-border/50 shadow-elevated transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2">
                  <img 
                    src={profileImage2} 
                    alt="Matam Paramesh Kumar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -inset-2 rounded-3xl bg-primary/10 -z-10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <p className="body-lg mb-8 text-center">
              B.Tech graduate in Computer Science & Engineering (AI & ML) from REVA University
              with a CGPA of 9.08. Strong foundation in Artificial Intelligence, Machine Learning,
              Deep Learning, and Data Science.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="body-md mb-12 text-center">
              Hands-on experience building GenAI applications, LLM-powered assistants, 
              automation pipelines, and scalable backend APIs. Research-oriented engineer 
              with publications in international conferences, focused on delivering 
              production-grade AI systems.
            </p>
          </AnimatedSection>

          {/* Quick stats */}
          <AnimatedSection delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card-premium text-center group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-2">9.08</h3>
                <p className="text-sm text-muted-foreground">CGPA at REVA University</p>
              </div>

              <div className="card-premium text-center group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-2">IEEE</h3>
                <p className="text-sm text-muted-foreground">Published at ICIMSET 2025</p>
              </div>

              <div className="card-premium text-center group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading-md mb-2">Bengaluru</h3>
                <p className="text-sm text-muted-foreground">Based in India</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
