import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';

// Typewriter effect component
const Typewriter = ({ text, delay, className = '' }: { text: string; delay: number; className?: string }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text]);

  return <span className={className}>{displayText}</span>;
};

// Floating orb component for background decoration
const FloatingOrb = ({ delay, size, top, left, color }: { delay: number; size: number; top: string; left: string; color: string }) => {
  return (
    <div 
      className="absolute rounded-full opacity-0 animate-float"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        top,
        left,
        animationDelay: `${delay}ms`,
        animationFillMode: 'forwards',
        filter: 'blur(8px)'
      }}
    />
  );
};

export function Hero() {
  const [showContent, setShowContent] = useState(false);
  const [showSpacedName, setShowSpacedName] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger initial content
    const timer = setTimeout(() => {
      setShowContent(true);
      
      // Show spaced name after a short delay
      const nameTimer = setTimeout(() => {
        setShowSpacedName(true);
      }, 1000);
      
      return () => clearTimeout(nameTimer);
    }, 100);
    
    return () => clearTimeout(timer);

    // Add parallax effect on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      
      const { clientX, clientY } = e;
      const { width, height } = heroRef.current.getBoundingClientRect();
      
      const moveX = (clientX - width / 2) * 0.01;
      const moveY = (clientY - height / 2) * 0.01;
      
      heroRef.current.style.setProperty('--move-x', `${moveX}px`);
      heroRef.current.style.setProperty('--move-y', `${moveY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden"
      style={{
        '--move-x': '0px',
        '--move-y': '0px',
      } as React.CSSProperties}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-subtle to-background" />
      
      {/* Animated orbs */}
      <FloatingOrb delay={200} size={300} top="10%" left="10%" color="hsl(var(--primary) / 0.05)" />
      <FloatingOrb delay={400} size={400} top="60%" left="80%" color="hsl(var(--primary) / 0.03)" />
      <FloatingOrb delay={600} size={250} top="70%" left="15%" color="hsl(var(--primary) / 0.04)" />
      
      {/* Subtle grid pattern with parallax */}
      <div 
        className="absolute inset-0 opacity-[0.03] transform-gpu transition-transform duration-300"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          transform: 'translate3d(calc(var(--move-x) * 0.5), calc(var(--move-y) * 0.5), 0)',
        }}
      />

      <div className="section-container relative z-10 py-20 transform-gpu transition-transform duration-300"
        style={{
          transform: 'translate3d(calc(var(--move-x) * 0.1), calc(var(--move-y) * 0.1), 0)'
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* Name with smooth spacing animation */}
          <h1 className="heading-xl mb-6 font-bold tracking-tight">
            {showContent && (
              <div className="relative inline-block">
                <div className={`transition-all duration-700 ease-out ${showSpacedName ? 'tracking-normal' : 'tracking-tight'}`}>
                  <span className={`inline-block transition-all duration-300 ${showSpacedName ? 'mr-1' : 'mr-0'}`}>
                    Matam
                  </span>
                  <span className={`inline-block transition-all duration-300 ${showSpacedName ? 'mr-1' : 'mr-0'}`}>
                    Paramesh
                  </span>
                  <span className="inline-block">
                    Kumar
                  </span>
                </div>
                
                {/* Decorative underline */}
                <div 
                  className={`h-1 bg-gradient-to-r from-primary to-primary/70 mt-2 transition-all duration-1000 ${showSpacedName ? 'w-full opacity-100' : 'w-0 opacity-0'}`}
                  style={{
                    backgroundImage: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--primary) / 0.7))'
                  }}
                />
              </div>
            )}
          </h1>

          {/* Title with typewriter effect */}
          <div className="text-lg md:text-xl text-muted-foreground font-medium mb-8 h-8 md:h-10 flex items-center justify-center">
            {showContent && (
              <div className="relative inline-flex items-center">
                <Typewriter 
                  text="AI & Machine Learning Engineer | Full-Stack Developer" 
                  delay={50}
                  className="inline"
                />
                <span className="ml-1 animate-pulse">|</span>
              </div>
            )}
          </div>

          {/* Summary with fade-in */}
          <div className="body-lg max-w-2xl mx-auto mb-12 opacity-0 animate-fade-in"
            style={{ 
              animationDelay: '1.5s',
              animationFillMode: 'forwards'
            }}
          >
            <Typewriter 
              text="AI & ML Engineer specializing in GenAI, LLM-powered systems, and scalable full-stack applications. Experienced in research, predictive modeling, and production-ready AI solutions." 
              delay={10}
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 opacity-0 animate-fade-in"
            style={{
              animationDelay: '1.8s',
              animationFillMode: 'forwards'
            }}
          >
            <Button 
              size="lg" 
              className="group relative overflow-hidden"
              onClick={() => scrollToSection('projects')}
            >
              <span className="relative z-10 flex items-center">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="group relative overflow-hidden"
              onClick={() => scrollToSection('contact')}
            >
              <span className="relative z-10 flex items-center">
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-background/5 to-background/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </Button>
          </div>
          
          {/* Decorative elements */}
          <div className="mt-16 opacity-0 animate-fade-in"
            style={{
              animationDelay: '2s',
              animationFillMode: 'forwards'
            }}
          >
            <div className="inline-flex items-center text-xs text-muted-foreground/50">
              <Sparkles className="h-3 w-3 mr-2 animate-pulse" />
              <span>Building the future with AI & Code</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in"
        style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/40 rounded-full animate-float" />
        </div>
      </div>
    </section>
  );
}
