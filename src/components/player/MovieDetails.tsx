import { useEffect, useRef } from 'react';
import { X, Play, Plus, ThumbsUp, Share } from 'lucide-react';
import type { Movie } from '@/types';
import gsap from 'gsap';

interface MovieDetailsProps {
  movie: Movie;
  onClose: () => void;
  onPlay: () => void;
}

export function MovieDetails({ movie, onClose, onPlay }: MovieDetailsProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(
      modalRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' }
    );

    gsap.fromTo(
      contentRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, delay: 0.1, ease: 'power2.out' }
    );
  }, []);

  const handleClose = () => {
    gsap.to(contentRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
    });

    gsap.to(modalRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      ease: 'power2.in',
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-4xl bg-[#181818] rounded-lg overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Hero Image */}
        <div className="relative h-[400px] md:h-[500px]">
          <img
            src={movie.heroImage || movie.image}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#181818]/80 to-transparent" />

          {/* Title and Actions */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {movie.title}
            </h1>

            <div className="flex items-center gap-4">
              <button
                onClick={onPlay}
                className="hero-button hero-button-primary"
              >
                <Play className="w-6 h-6 fill-black" />
                Play
              </button>
              <button className="w-12 h-12 rounded-full border-2 border-gray-500 flex items-center justify-center text-white hover:border-white transition-colors">
                <Plus className="w-6 h-6" />
              </button>
              <button className="w-12 h-12 rounded-full border-2 border-gray-500 flex items-center justify-center text-white hover:border-white transition-colors">
                <ThumbsUp className="w-6 h-6" />
              </button>
              <button className="w-12 h-12 rounded-full border-2 border-gray-500 flex items-center justify-center text-white hover:border-white transition-colors">
                <Share className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Left Column */}
            <div className="flex-1">
              {/* Metadata */}
              <div className="flex items-center gap-4 mb-4 text-sm">
                <span className="text-[#46d369] font-semibold">{movie.match}% Match</span>
                <span className="text-gray-300">{movie.year}</span>
                <span className="border border-gray-500 px-1 text-xs">{movie.rating}</span>
                <span className="text-gray-300">{movie.duration}</span>
                <span className="border border-gray-500 px-1 text-xs">HD</span>
              </div>

              {/* Description */}
              <p className="text-white text-lg leading-relaxed mb-6">
                {movie.description}
              </p>
            </div>

            {/* Right Column */}
            <div className="w-full md:w-72 space-y-4">
              <div>
                <span className="text-gray-500">Cast:</span>{' '}
                <span className="text-white">
                  Actor Name, Actress Name, Supporting Actor
                </span>
              </div>
              <div>
                <span className="text-gray-500">Genres:</span>{' '}
                <span className="text-white">
                  {movie.genres.join(', ')}
                </span>
              </div>
              <div>
                <span className="text-gray-500">This show is:</span>{' '}
                <span className="text-white">Exciting, Suspenseful, Action-packed</span>
              </div>
            </div>
          </div>

          {/* More Like This Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-6">More Like This</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-video bg-[#2a2a2a] rounded-md overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                >
                  <img
                    src={`/images/poster-${(i % 10) + 1}.jpg`}
                    alt={`Similar movie ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
