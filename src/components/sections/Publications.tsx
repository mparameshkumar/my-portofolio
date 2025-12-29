import { AnimatedSection } from '@/components/AnimatedSection';
import { FileText, Award } from 'lucide-react';

const publications = [
  {
    title: 'NOVA AI – GenAI Voice Assistant',
    venue: 'IEEE ICIMSET Conference 2025',
    type: 'Conference Paper',
    description: 'Research on voice-based generative AI assistant leveraging Large Language Models for intelligent conversational interactions.',
  },
  {
    title: 'Early Detection of Alzheimer\'s Disease',
    venue: 'REVA University',
    type: 'Research Publication',
    description: 'Machine learning-based approach for early prediction and detection of Alzheimer\'s disease using clinical data analysis.',
  },
];

export function Publications() {
  return (
    <section id="publications" className="py-24 md:py-32">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="heading-lg text-center mb-4">Research & Publications</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Contributing to the field of AI research
          </p>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto space-y-6">
          {publications.map((pub, index) => (
            <AnimatedSection key={pub.title} delay={index * 150}>
              <div className="card-premium flex gap-6">
                <div className="hidden sm:flex w-14 h-14 rounded-xl bg-primary/10 items-center justify-center flex-shrink-0">
                  {index === 0 ? (
                    <Award className="w-7 h-7 text-primary" />
                  ) : (
                    <FileText className="w-7 h-7 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-lg font-semibold">{pub.title}</h3>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full whitespace-nowrap">
                      {pub.type}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">
                    {pub.venue}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {pub.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
