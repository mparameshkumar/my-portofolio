import { useState } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Sparkles, Brain, HeartPulse, MessageSquare, CreditCard, BarChart3, Bus, Bot } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'NOVA AI',
    subtitle: 'GenAI Voice Assistant',
    description: 'Voice-based GenAI assistant using Large Language Models for natural conversational interactions.',
    details: 'NOVA AI is an advanced voice assistant that leverages state-of-the-art LLMs to provide intelligent, context-aware responses. Built with speech recognition and synthesis capabilities, it offers a seamless conversational experience.',
    tags: ['GenAI', 'LLMs', 'Voice AI', 'Python'],
    icon: Sparkles,
    highlight: 'Published at IEEE ICIMSET 2025',
    featured: true,
  },
  {
    id: 2,
    title: 'Alzheimer\'s Detection',
    subtitle: 'ML-Based Prediction System',
    description: 'Machine learning model for early detection of Alzheimer\'s disease using medical data analysis.',
    details: 'Developed a predictive model using Streamlit and FastAPI for early detection of Alzheimer\'s disease. Utilizes advanced ML algorithms to analyze patient data and provide risk assessments.',
    tags: ['Machine Learning', 'Healthcare', 'Streamlit', 'FastAPI'],
    icon: Brain,
    highlight: 'Research Publication at REVA University',
    featured: true,
  },
  {
    id: 3,
    title: 'Hospital Mortality',
    subtitle: 'Patient Survival Analysis',
    description: 'ML model for predicting patient survival outcomes in hospital settings.',
    details: 'Built a comprehensive machine learning model that analyzes patient data to predict mortality risk, helping healthcare providers make informed decisions about patient care.',
    tags: ['Machine Learning', 'Healthcare', 'Predictive Modeling'],
    icon: HeartPulse,
  },
  {
    id: 4,
    title: 'Conversational Chat-Bot',
    subtitle: 'NLP-Powered Assistant',
    description: 'Natural language processing assistant with modern React UI and FastAPI backend.',
    details: 'Full-stack conversational AI application featuring a React frontend with real-time chat capabilities and a FastAPI backend for NLP processing.',
    tags: ['NLP', 'React', 'FastAPI', 'Full-Stack'],
    icon: MessageSquare,
  },
  {
    id: 5,
    title: 'Bank Loan Prediction',
    subtitle: 'Supervised ML Classification',
    description: 'Machine learning model for predicting bank loan approval decisions.',
    details: 'Developed a supervised learning classification model that analyzes applicant data to predict loan approval probability with high accuracy.',
    tags: ['Machine Learning', 'Classification', 'FinTech'],
    icon: CreditCard,
  },
  {
    id: 6,
    title: 'Netflix BI Dashboard',
    subtitle: 'Power BI Analytics',
    description: 'Comprehensive Power BI dashboard for Netflix user engagement insights.',
    details: 'Created an interactive Power BI dashboard analyzing Netflix viewing patterns, user engagement metrics, and content performance indicators.',
    tags: ['Power BI', 'Data Visualization', 'Analytics'],
    icon: BarChart3,
  },
  {
    id: 7,
    title: 'Bus Ticket Booking',
    subtitle: 'Full-Stack Web Application',
    description: 'End-to-end bus ticket booking system with cloud deployment.',
    details: 'Complete full-stack application featuring user authentication, seat selection, payment processing, and deployment on AWS EC2 and S3.',
    tags: ['Full-Stack', 'AWS', 'PostgreSQL', 'JavaScript'],
    icon: Bus,
  },
  {
    id: 8,
    title: 'N8N Telegram Bot',
    subtitle: 'Automated Job Assistant',
    description: 'Automated Telegram bot for job search assistance using N8N framework.',
    details: 'Built an intelligent Telegram bot using N8N automation framework that helps users with job search, application tracking, and career guidance.',
    tags: ['Automation', 'N8N', 'Telegram', 'Bot'],
    icon: Bot,
  },
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32 bg-subtle">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="heading-lg text-center mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            From research to production-ready applications
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <AnimatedSection
                key={project.id}
                delay={index * 80}
              >
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full text-left card-premium group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    {project.featured && (
                      <Badge variant="secondary" className="text-xs">
                        Published
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>

                  {project.highlight && (
                    <p className="mt-4 text-xs font-medium text-primary">
                      {project.highlight}
                    </p>
                  )}
                </button>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Project Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="sm:max-w-lg">
            {selectedProject && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <selectedProject.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <DialogTitle className="text-xl">{selectedProject.title}</DialogTitle>
                      <p className="text-sm text-muted-foreground">{selectedProject.subtitle}</p>
                    </div>
                  </div>
                  <DialogDescription className="text-base leading-relaxed pt-4">
                    {selectedProject.details}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="skill-tag text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                {selectedProject.highlight && (
                  <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <p className="text-sm font-medium text-primary">
                      🏆 {selectedProject.highlight}
                    </p>
                  </div>
                )}
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
