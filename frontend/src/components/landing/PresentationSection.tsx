import { VideoFacade } from './VideoFacade';
import { Wind, Droplets, Sparkles, UtensilsCrossed } from 'lucide-react';

const features = [
  {
    icon: Wind,
    title: 'Climatisation',
    description: 'Toutes les chambres sont équipées de systèmes de climatisation modernes.'
  },
  {
    icon: Droplets,
    title: 'Piscine Privée',
    description: 'Piscine chauffée au cœur du patio pour des moments de détente exclusifs.'
  },
  {
    icon: Sparkles,
    title: 'Hamman Traditionnel',
    description: 'Authentique hamman marocain pour une expérience de bien-être unique.'
  },
  {
    icon: UtensilsCrossed,
    title: 'Service Conciergerie',
    description: 'Notre équipe disponible 24/7 pour personnaliser votre séjour.'
  }
];

export function PresentationSection() {
  return (
    <section id="presentation" className="section-luxury bg-[var(--color-cream)]">
      <div className="container-luxury">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[var(--color-terracotta)] text-sm uppercase tracking-widest mb-4 block">
            L'Expérience
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Une Oasis de <span className="italic text-[var(--color-terracotta)]">Sérénité</span>
          </h2>
          <p className="text-[var(--color-charcoal-light)] text-lg leading-relaxed">
            Niché dans les ruelles pittoresques de la médina, notre riad allie l'authenticité 
            de l'architecture marocaine traditionnelle au confort contemporain. Chaque détail 
            a été pensé pour créer une atmosphère de calme et d'élégance.
          </p>
        </div>

        {/* Videos */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <VideoFacade
            videoUrl="https://www.youtube.com/embed/EXAMPLE1?autoplay=1"
            thumbnailUrl="/images/video-thumb-1.jpg"
            title="Visite virtuelle du Riad"
          />
          <VideoFacade
            videoUrl="https://www.youtube.com/embed/EXAMPLE2?autoplay=1"
            thumbnailUrl="/images/video-thumb-2.jpg"
            title="Les alentours de la Médina"
          />
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div 
              key={feature.title}
              className="glass-card p-6 text-center group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--color-terracotta)]/10 
                            flex items-center justify-center group-hover:bg-[var(--color-terracotta)]/20 
                            transition-colors">
                <feature.icon className="w-6 h-6 text-[var(--color-terracotta)]" />
              </div>
              <h3 className="font-serif text-xl mb-2">{feature.title}</h3>
              <p className="text-[var(--color-gray-medium)] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
