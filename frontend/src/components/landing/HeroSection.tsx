import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  videoPoster?: string;
  onCtaClick?: () => void;
}

export function HeroSection({ videoPoster, onCtaClick }: HeroSectionProps) {
  const scrollToContent = () => {
    const element = document.getElementById('presentation');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={videoPoster || '/images/hero-poster.jpg'}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
          {/* Fallback si pas de vidéo */}
        </video>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4">
        <div className="animate-fade-in-up">
          <span className="inline-block mb-6 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full 
                           text-sm tracking-widest uppercase border border-white/20">
            Marrakech Médina
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium mb-6 leading-tight">
            Un Havre de
            <span className="block italic text-[var(--color-gold-soft)]">Paix & de Luxe</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Découvrez notre riad d'exception au cœur de la médina. 
            Une expérience authentique alliant tradition marocaine et confort moderne.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onCtaClick}
              className="btn-luxury btn-luxury-primary"
            >
              Réserver maintenant
            </button>
            <button 
              onClick={scrollToContent}
              className="btn-luxury btn-luxury-outline border-white text-white hover:bg-white hover:text-[var(--color-charcoal)]"
            >
              Découvrir
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white 
                   transition-colors animate-bounce"
        aria-label="Scroll vers le contenu"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
}
