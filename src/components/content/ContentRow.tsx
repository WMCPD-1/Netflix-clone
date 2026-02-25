import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import type { Movie } from '@/types';
import gsap from 'gsap';

interface ContentRowProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
}

export function ContentRow({ title, movies, onMovieClick }: ContentRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [hoveredMovie, setHoveredMovie] = useState<number | null>(null);

  const checkScrollButtons = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -rowRef.current.clientWidth * 0.8 : rowRef.current.clientWidth * 0.8;
      gsap.to(rowRef.current, {
        scrollLeft: rowRef.current.scrollLeft + scrollAmount,
        duration: 0.5,
        ease: 'power2.out',
        onUpdate: checkScrollButtons,
      });
    }
  };

  return (
    <div className="content-row px-4 md:px-12 lg:px-16 mb-8">
      {/* Row Title */}
      <h2 className="row-title flex items-center gap-2 group cursor-pointer">
        {title}
        <span className="text-[#54b9c5] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
          Explore All <ChevronRight className="w-4 h-4" />
        </span>
      </h2>

      {/* Scroll Container */}
      <div className="relative group/row">
        {/* Left Scroll Button */}
        <button
          onClick={() => scroll('left')}
          className={`scroll-button scroll-button-left rounded-r-md ${
            canScrollLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>

        {/* Movies Container */}
        <div
          ref={rowRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide scroll-smooth pb-8 -mb-8"
          onScroll={checkScrollButtons}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie, index) => (
            <div
              key={movie.id}
              className="flex-shrink-0 w-[200px] md:w-[240px] lg:w-[280px] relative"
              onMouseEnter={() => setHoveredMovie(movie.id)}
              onMouseLeave={() => setHoveredMovie(null)}
            >
              <div
                className={`movie-card aspect-[2/3] rounded-md overflow-hidden transition-all duration-300 ${
                  hoveredMovie === movie.id
                    ? 'scale-110 z-50 shadow-2xl'
                    : hoveredMovie !== null
                    ? 'scale-95 opacity-70'
                    : ''
                }`}
                style={{
                  transformOrigin: index === 0 ? 'left center' : index === movies.length - 1 ? 'right center' : 'center center',
                }}
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />

                {/* Hover Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 ${
                    hoveredMovie === movie.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {/* Hover Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 mb-3">
                      <button
                        onClick={() => onMovieClick(movie)}
                        className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors"
                      >
                        <Play className="w-4 h-4 fill-black text-black" />
                      </button>
                      <button className="w-8 h-8 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors">
                        <Plus className="w-4 h-4 text-white" />
                      </button>
                      <button className="w-8 h-8 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors">
                        <ThumbsUp className="w-4 h-4 text-white" />
                      </button>
                      <button
                        onClick={() => onMovieClick(movie)}
                        className="w-8 h-8 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors ml-auto"
                      >
                        <ChevronDown className="w-4 h-4 text-white" />
                      </button>
                    </div>

                    {/* Movie Info */}
                    <h3 className="text-white font-semibold text-sm mb-1">{movie.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-300">
                      <span className="text-[#46d369]">{movie.match}% Match</span>
                      <span>{movie.rating}</span>
                      <span>{movie.duration}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {movie.genres.slice(0, 3).map((genre) => (
                        <span key={genre} className="text-xs text-gray-400">
                          {genre} •
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => scroll('right')}
          className={`scroll-button scroll-button-right rounded-l-md ${
            canScrollRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
}
