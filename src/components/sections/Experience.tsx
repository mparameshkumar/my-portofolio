import { AnimatedSection } from '@/components/AnimatedSection';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'Siemens Healthineers',
    role: 'Graduate Trainee',
    description: 'Worked on C#, Object-Oriented Programming, and Data Structures & Algorithms.',
    skills: ['C#', 'OOPS', 'DSA'],
  },
  {
    company: 'NTT DATA Business Solutions',
    role: 'Data Science Intern',
    description: 'Built predictive machine learning models for business analytics.',
    skills: ['Machine Learning', 'Data Science', 'Python'],
  },
  {
    company: 'Acufore India Pvt. Ltd.',
    role: 'AI Developer',
    description: 'Full-stack development and API design for enterprise applications.',
    skills: ['Full-Stack', 'API Development', 'JavaScript'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-subtle">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="heading-lg text-center mb-4">Experience</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Professional journey in tech
          </p>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <AnimatedSection key={exp.company} delay={index * 150}>
                  <div className="relative flex gap-6">
                    {/* Timeline dot */}
                    <div className="hidden md:flex w-12 h-12 rounded-full bg-background border-2 border-primary items-center justify-center flex-shrink-0 z-10">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>

                    <div className="flex-1 card-premium">
                      <h3 className="text-lg font-semibold mb-1">{exp.company}</h3>
                      <p className="text-sm font-medium text-primary mb-3">{exp.role}</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span key={skill} className="skill-tag text-xs">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
