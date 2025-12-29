import { AnimatedSection } from '@/components/AnimatedSection';
import { Bike, ChefHat, Target } from 'lucide-react';
import profileMoto from '@/assets/profile-moto.jpg';
import profileCooking from '@/assets/profile-cooking.png';
import profileBadminton from '@/assets/profile-badminton.png';

const hobbies = [
  {
    icon: Bike,
    title: 'Moto Riding',
    description: 'Exploring scenic routes and feeling the freedom of the open road on my Kawasaki Z900.',
    image: profileMoto,
  },
  {
    icon: ChefHat,
    title: 'Cooking',
    description: 'Experimenting with flavors and creating delicious dishes from scratch.',
    image: profileCooking,
  },
  {
    icon: Target,
    title: 'Badminton',
    description: 'Staying active and competitive on the court with fast-paced rallies.',
    image: profileBadminton,
  },
];

export function Hobbies() {
  return (
    <section id="hobbies" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      
      <div className="section-container relative z-10">
        <AnimatedSection>
          <h2 className="heading-lg text-center mb-4">Beyond Code</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            When I'm not building AI systems
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hobbies.map((hobby, index) => (
            <AnimatedSection
              key={hobby.title}
              delay={index * 150}
              animation="scale-in"
              className="group"
            >
              <div className="card-premium h-full overflow-hidden hover:shadow-glow transition-all duration-500">
                <div className="relative h-64 -mx-6 -mt-6 mb-6 overflow-hidden">
                  <img
                    src={hobby.image}
                    alt={hobby.title}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                </div>
                
                <div className={`flex items-center gap-4 mb-4 ${hobby.image ? '' : 'pt-2'}`}>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <hobby.icon className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{hobby.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {hobby.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
