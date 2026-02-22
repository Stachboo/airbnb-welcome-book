import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

const placeholderImages: GalleryImage[] = [
  { src: '/images/riad-1.jpg', alt: 'Patio central avec piscine', category: 'Extérieur' },
  { src: '/images/riad-2.jpg', alt: 'Salon marocain', category: 'Intérieur' },
  { src: '/images/riad-3.jpg', alt: 'Suite principale', category: 'Chambres' },
  { src: '/images/riad-4.jpg', alt: 'Terrasse panoramique', category: 'Extérieur' },
  { src: '/images/riad-5.jpg', alt: 'Salle à manger', category: 'Intérieur' },
  { src: '/images/riad-6.jpg', alt: 'Détail architecture', category: 'Détails' },
];

interface GalleryGridProps {
  images?: GalleryImage[];
}

export function GalleryGrid({ images = placeholderImages }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('Tout');

  const categories = ['Tout', ...new Set(images.map(img => img.category))];
  
  const filteredImages = activeFilter === 'Tout' 
    ? images 
    : images.filter(img => img.category === activeFilter);

  const openLightbox = (index: number) => {
    const realIndex = images.findIndex(img => img === filteredImages[index]);
    setSelectedIndex(realIndex);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (selectedIndex === null) return;
    
    const newIndex = direction === 'prev' 
      ? (selectedIndex - 1 + images.length) % images.length
      : (selectedIndex + 1) % images.length;
    
    setSelectedIndex(newIndex);
  };

  return (
    <section className="section-luxury bg-[var(--color-ivory)]">
      <div className="container-luxury">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[var(--color-terracotta)] text-sm uppercase tracking-widest mb-4 block">
            Galerie
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Un Aperçu de Votre <span className="italic">Évasion</span>
          </h2>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm transition-all duration-300
                  ${activeFilter === cat 
                    ? 'bg-[var(--color-charcoal)] text-white' 
                    : 'bg-transparent text-[var(--color-charcoal)] border border-[var(--color-charcoal)]/20 hover:border-[var(--color-charcoal)]'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredImages.map((image, index) => (
            <div
              key={image.src}
              onClick={() => openLightbox(index)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer"
            >
              {/* Placeholder avec shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 
                            bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
              
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 
                         group-hover:scale-110 opacity-0 group-hover:opacity-100"
                loading="lazy"
                onLoad={(e) => {
                  (e.target as HTMLImageElement).style.opacity = '1';
                }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 
                           transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs">
                  {image.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox('prev'); }}
            className="absolute left-4 text-white/80 hover:text-white p-2"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox('next'); }}
            className="absolute right-4 text-white/80 hover:text-white p-2"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
          
          <img
            src={images[selectedIndex].src}
            alt={images[selectedIndex].alt}
            className="max-w-[90vw] max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
