import { useEffect, useRef } from 'react';

const FloatingElement = ({ size, left, top, delay, duration, color, shape = 'circle' }: {
  size: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  color: string;
  shape?: 'circle' | 'square' | 'triangle';
}) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    const animate = () => {
      if (!ref.current) return;
      
      const start = Date.now();
      const startX = left;
      const startY = top;
      const xAmplitude = 10 + Math.random() * 20;
      const yAmplitude = 20 + Math.random() * 40;
      const xPeriod = 8000 + Math.random() * 15000;
      const yPeriod = 5000 + Math.random() * 10000;
      const rotateSpeed = (Math.random() - 0.5) * 20; // Random rotation speed
      let rotation = 0;
      
      const updatePosition = () => {
        if (!ref.current) return;
        
        const elapsed = Date.now() - start;
        const xProgress = (elapsed % xPeriod) / xPeriod;
        const yProgress = (elapsed % yPeriod) / yPeriod;
        
        // Smooth floating motion with different periods for x and y
        const x = startX + Math.sin(xProgress * Math.PI * 2) * xAmplitude;
        const y = startY + Math.sin(yProgress * Math.PI * 2) * yAmplitude;
        
        // Smooth rotation
        rotation += rotateSpeed * 0.1;
        
        // Apply transformations
        ref.current.style.transform = `
          translate(-50%, -50%) 
          translate(${x}%, ${y}%)
          rotate(${rotation}deg)
        `;
        
        // Pulsing effect
        const pulse = 1 + Math.sin(elapsed * 0.002) * 0.1;
        ref.current.style.opacity = (0.6 + Math.sin(elapsed * 0.001) * 0.3).toString();
        ref.current.style.scale = pulse.toString();
        
        if (ref.current) {
          requestAnimationFrame(updatePosition);
        }
      };
      
      updatePosition();
    };
    
    const timeout = setTimeout(animate, delay);
    return () => clearTimeout(timeout);
  }, [delay, left, top]);
  
  // Define shape styles
  const shapeStyles = {
    circle: {
      className: 'rounded-full',
      style: {}
    },
    blob: {
      className: 'rounded-[40%]',
      style: {
        filter: 'blur(1px)',
        transform: 'rotate(45deg)'
      }
    },
    hexagon: {
      className: '',
      style: {
        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        transform: 'rotate(15deg)'
      }
    },
    diamond: {
      className: '',
      style: {
        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        transform: 'rotate(45deg)'
      }
    },
    star: {
      className: '',
      style: {
        clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        transform: 'scale(0.8)'
      }
    },
    cross: {
      className: '',
      style: {
        clipPath: 'polygon(40% 0%, 60% 0%, 60% 40%, 100% 40%, 100% 60%, 60% 60%, 60% 100%, 40% 100%, 40% 60%, 0% 60%, 0% 40%, 40% 40%)'
      }
    }
  }[shape];
  
  const { className: shapeClassName, style: shapeSpecificStyle } = shapeStyles;
  
  // Add shadow and transition for better visibility
  const commonStyles: React.CSSProperties = {
    boxShadow: `0 4px 15px ${color}20`,
    transition: 'all 0.5s ease-out',
    willChange: 'transform, opacity',
    zIndex: 1, // Ensure elements appear above other content
    pointerEvents: 'none' as const, // Ensure they don't interfere with clicks
  };
  
  return (
    <div 
      ref={ref}
      className={`absolute ${shapeClassName} transition-all duration-1000 hover:opacity-80`}
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        ...commonStyles,
        ...shapeSpecificStyle,
      }}
    />
  );
};

export function FloatingElements() {
  // Generate random floating elements
  const elements = [];
  const colors = [
    'hsl(var(--primary) / 0.5)',
    'hsl(var(--primary) / 0.4)',
    'hsl(var(--primary) / 0.3)',
    'hsl(var(--primary) / 0.2)'
  ];
  
  // Define safe zones (areas where elements won't appear - center 60% of screen)
  const safeZoneX = 20; // 20% from left and right
  const safeZoneY = 20; // 20% from top and bottom
  
  // Add more elements with different properties
  for (let i = 0; i < 40; i++) {  // Increased number of elements
    // Determine position - avoid center area
    let left, top;
    if (Math.random() > 0.5) {
      // Place in side zones
      left = Math.random() < 0.5 ? 
        Math.random() * safeZoneX : 
        100 - safeZoneX + Math.random() * safeZoneX;
      top = Math.random() * 100;
    } else {
      // Place in top/bottom zones
      left = Math.random() * 100;
      top = Math.random() < 0.5 ? 
        Math.random() * safeZoneY : 
        100 - safeZoneY + Math.random() * safeZoneY;
    }
    
    // More shape variety
    const shapeOptions = ['circle', 'blob', 'hexagon', 'diamond', 'star', 'cross'] as const;
    const shape = shapeOptions[Math.floor(Math.random() * shapeOptions.length)];
    
    elements.push({
      size: 6 + Math.random() * 12,  // Slightly smaller elements
      left,
      top,
      delay: Math.random() * 7000,
      duration: 4000 + Math.random() * 10000,  // Slower, more elegant movement
      color: colors[Math.floor(Math.random() * colors.length)],
      shape
    });
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
      {/* Subtle gradient mesh - top right */}
      <div 
        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full opacity-[0.03]"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 60%)',
        }}
      />
      
      {/* Subtle gradient mesh - bottom left */}
      <div 
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.02]"
        style={{
          background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 60%)',
        }}
      />
      
      {/* Fine grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      
      {/* Subtle moving gradient - very slow drift */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] opacity-[0.02] animate-drift"
        style={{
          background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, transparent 50%, hsl(var(--primary)) 100%)',
          filter: 'blur(100px)',
        }}
      />
      
      {/* Animated floating elements */}
      {elements.map((el, idx) => (
        <FloatingElement
          key={idx}
          size={el.size}
          left={el.left}
          top={el.top}
          delay={el.delay}
          duration={el.duration}
          color={el.color}
          shape={el.shape}
        />
      ))}
      
      {/* Subtle line accents */}
      <div className="absolute top-[20%] left-[5%] w-px h-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="absolute bottom-[30%] right-[8%] w-px h-32 bg-gradient-to-b from-transparent via-primary/4 to-transparent" />
      <div className="absolute top-[60%] left-[15%] w-16 h-px bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)',
            backgroundSize: '40px 40px',
            animation: 'gridMove 20s linear infinite',
          }}
        />
      </div>
      
      {/* Pulsing circles */}
      <div className="absolute top-1/4 right-1/4 w-40 h-40 rounded-full border border-primary/10 animate-ping-slow" />
      <div className="absolute bottom-1/3 left-1/4 w-32 h-32 rounded-full border border-primary/5 animate-ping-slower" style={{ animationDelay: '2s' }} />
    </div>
  );
}
