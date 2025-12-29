import { AnimatedSection, StaggerContainer } from '@/components/AnimatedSection';

const skillCategories = [
  {
    title: 'Programming & Core',
    skills: ['Python', 'C', 'C++', 'Java', 'C#', 'JavaScript', 'DSA', 'OOPS', 'SDLC'],
  },
  {
    title: 'AI / ML Fundamentals',
    skills: ['Machine Learning', 'Deep Learning', 'CNNs', 'RNNs', 'Transformers', 'Feature Engineering', 'Model Evaluation', 'Time Series', 'Statistical Learning'],
  },
  {
    title: 'LLMs & GenAI',
    skills: ['Large Language Models', 'Prompt Engineering', 'RAG', 'Embeddings', 'Semantic Search', 'Vector Databases', 'Conversational AI', 'Voice Assistants', 'Tool Calling', 'LLM Optimization'],
  },
  {
    title: 'NLP & IR',
    skills: ['Text Classification', 'NER', 'Sentiment Analysis', 'Question Answering', 'Document Indexing'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'HuggingFace', 'LangChain', 'OpenAI APIs', 'Gemini API'],
  },
  {
    title: 'Backend & APIs',
    skills: ['FastAPI', 'REST APIs', 'Authentication', 'Async Design'],
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'Tailwind CSS', 'Responsive Design', 'Streamlit'],
  },
  {
    title: 'Databases & Cloud',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'AWS EC2', 'AWS S3', 'Linux', 'Git', 'Docker'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
      {/* Reveal effect background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/[0.02] rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/[0.03] rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-border/10 rounded-full" />
      
      <div className="section-container relative z-10">
        <AnimatedSection>
          <h2 className="heading-lg text-center mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            A comprehensive toolkit for building intelligent systems
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <AnimatedSection 
              key={category.title}
              delay={categoryIndex * 100}
              animation="scale-in"
              className="card-premium group hover:border-primary/20"
            >
              <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform duration-300" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skill} 
                    className="skill-tag"
                    style={{ 
                      animationDelay: `${skillIndex * 50}ms`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
