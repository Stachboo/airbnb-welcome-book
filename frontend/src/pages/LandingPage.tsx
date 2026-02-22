import { useNavigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { SEO } from '@/components/landing/SEO';
import { HeroSection } from '@/components/landing/HeroSection';
import { PresentationSection } from '@/components/landing/PresentationSection';
import { GalleryGrid } from '@/components/landing/GalleryGrid';
import '@/styles/theme.css';

export function LandingPage() {
  const navigate = useNavigate();

  const handleCtaClick = () => {
    navigate('/welcome');
  };

  return (
    <HelmetProvider>
      <div className="landing-page">
        <SEO 
          title="Riad Marrakech - Location de Luxe | Marrakech Modern Luxury"
          description="Découvrez un havre de paix au cœur de la médina de Marrakech. Riad d'exception avec piscine, hamman et service conciergerie haut de gamme."
          url="https://votre-domaine.com"
        />
        
        <main>
          <HeroSection onCtaClick={handleCtaClick} />
          <PresentationSection />
          <GalleryGrid />
          
          {/* CTA Section */}
          <section className="section-luxury bg-[var(--color-charcoal)] text-white text-center">
            <div className="container-luxury">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">
                Prêt à Vivre l'<span className="italic text-[var(--color-gold-soft)]">Expérience</span> ?
              </h2>
              <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
                Réservez dès maintenant et laissez-vous séduire par la magie de Marrakech 
                dans un cadre d'exception.
              </p>
              <button 
                onClick={handleCtaClick}
                className="btn-luxury btn-luxury-primary bg-[var(--color-terracotta)]"
              >
                Accéder à l'espace voyageurs
              </button>
            </div>
          </section>
          
          {/* Footer */}
          <footer className="bg-[var(--color-charcoal)] text-white/60 py-12 border-t border-white/10">
            <div className="container-luxury">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-white mb-2">Riad Marrakech</h3>
                  <p className="text-sm">Une expérience de luxe au cœur de la Médina</p>
                </div>
                <div className="flex gap-6 text-sm">
                  <a href="/admin" className="hover:text-white transition-colors">
                    Espace Propriétaire
                  </a>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10 text-center text-xs">
                © {new Date().getFullYear()} Riad Marrakech. Tous droits réservés.
              </div>
            </div>
          </footer>
        </main>
      </div>
    </HelmetProvider>
  );
}
