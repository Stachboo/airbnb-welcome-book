import { useState } from 'react';
import { Play } from 'lucide-react';

interface VideoFacadeProps {
  videoUrl: string;
  thumbnailUrl: string;
  title?: string;
  aspectRatio?: '16:9' | '4:3' | '1:1';
}

export function VideoFacade({ 
  videoUrl, 
  thumbnailUrl, 
  title = 'Vidéo de présentation',
  aspectRatio = '16:9'
}: VideoFacadeProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  const paddingTop = {
    '16:9': '56.25%',
    '4:3': '75%',
    '1:1': '100%'
  }[aspectRatio];

  if (isLoaded) {
    return (
      <div 
        className="relative w-full animate-fade-in-up"
        style={{ paddingTop }}
      >
        <iframe
          src={videoUrl}
          title={title}
          className="absolute inset-0 w-full h-full rounded-2xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div 
      className="relative w-full group cursor-pointer overflow-hidden rounded-2xl"
      style={{ paddingTop }}
      onClick={() => setIsLoaded(true)}
    >
      {/* Thumbnail */}
      <img
        src={thumbnailUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
      
      {/* Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center 
                        shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
          <Play className="w-8 h-8 text-[var(--color-terracotta)] ml-1" fill="currentColor" />
        </div>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-4 left-4 right-4">
        <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium
                         text-[var(--color-charcoal)]">
          {title}
        </span>
      </div>
    </div>
  );
}
