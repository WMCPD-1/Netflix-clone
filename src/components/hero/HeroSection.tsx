import { useEffect, useRef, useState } from 'react';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import type { Movie } from '@/types';
import gsap from 'gsap';

interface HeroSectionProps {
  movie: Movie;
  onPlayClick: () => void;
  onInfoClick: () => void;
}

export function HeroSection({ movie, onPlayClick, onInfoClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(
        heroRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' }
      );

      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
      );

      gsap.fromTo(
        descRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.8, ease: 'power2.out' }
      );

      gsap.fromTo(
        buttonsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 1, ease: 'back.out(1.7)' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [movie]);

  return (
    <div
      ref={heroRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={movie.heroImage || movie.image}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 netflix-gradient" />
        <div className="absolute inset-0 netflix-gradient-top" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full px-4 md:px-12 lg:px-16 pt-20">
          <div className="max-w-2xl">
            {/* Movie Info */}
            <div className="flex items-center gap-3 mb-4 text-sm">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                alt="Netflix"
                className="h-4 w-auto"
              />
              <span className="text-gray-300">Original</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-300">{movie.year}</span>
              <span className="text-gray-500">•</span>
              <span className="border border-gray-500 px-1 text-xs">{movie.rating}</span>
            </div>

            {/* Title */}
            <h1
              ref={titleRef}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 text-shadow"
            >
              {movie.title}
            </h1>

            {/* Match & Metadata */}
            <div className="flex items-center gap-4 mb-4 text-sm">
              <span className="text-[#46d369] font-semibold">{movie.match}% Match</span>
              <span className="text-gray-300">{movie.duration}</span>
              <span className="text-gray-300">HD</span>
              {movie.genres.map((genre, index) => (
                <span key={genre} className="text-gray-300">
                  {index > 0 && ' • '}{genre}
                </span>
              ))}
            </div>

            {/* Description */}
            <p
              ref={descRef}
              className="text-base md:text-lg text-gray-200 mb-8 line-clamp-3 text-shadow"
            >
              {movie.description}
            </p>

            {/* Buttons */}
            <div ref={buttonsRef} className="flex items-center gap-4">
              <button
                onClick={onPlayClick}
                className="hero-button hero-button-primary"
              >
                <Play className="w-6 h-6 fill-black" />
                Play
              </button>
              <button
                onClick={onInfoClick}
                className="hero-button hero-button-secondary"
              >
                <Info className="w-6 h-6" />
                More Info
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mute Button */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-32 right-8 w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center text-white hover:border-white hover:bg-white/10 transition-all"
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* Age Rating Badge */}
      <div className="absolute bottom-32 right-24 px-3 py-1 bg-white/20 backdrop-blur-sm border-l-4 border-white text-white text-sm">
        {movie.rating}
      </div>
    </div>
  );
}
