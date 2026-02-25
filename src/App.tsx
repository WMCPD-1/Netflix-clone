import { useState, useEffect, useRef } from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { ProfileSelector } from '@/components/navigation/ProfileSelector';
import { HeroSection } from '@/components/hero/HeroSection';
import { ContentRow } from '@/components/content/ContentRow';
import { VideoPlayer } from '@/components/player/VideoPlayer';
import { MovieDetails } from '@/components/player/MovieDetails';
import { FAQSection } from '@/components/faq/FAQSection';
import { Footer } from '@/components/footer/Footer';
import { heroMovie, contentRows, faqItems, userProfiles } from '@/data/movies';
import type { Movie, UserProfile } from '@/types';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const [detailedMovie, setDetailedMovie] = useState<Movie | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if user has a saved profile
    const savedProfile = localStorage.getItem('netflix-profile');
    if (savedProfile) {
      setSelectedProfile(JSON.parse(savedProfile));
    }
  }, []);

  useEffect(() => {
    if (selectedProfile) {
      localStorage.setItem('netflix-profile', JSON.stringify(selectedProfile));
      
      // Initialize scroll animations
      const ctx = gsap.context(() => {
        // Animate content rows on scroll
        gsap.utils.toArray<HTMLElement>('.content-row').forEach((row, index) => {
          gsap.fromTo(
            row,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
              delay: index * 0.1,
            }
          );
        });
      }, mainRef);

      return () => ctx.revert();
    }
  }, [selectedProfile]);

  const handleProfileSelect = (profile: UserProfile) => {
    gsap.to('.profile-card', {
      scale: 0.9,
      opacity: 0,
      duration: 0.3,
      stagger: 0.05,
      ease: 'power2.in',
      onComplete: () => setSelectedProfile(profile),
    });
  };

  const handlePlayMovie = (movie: Movie) => {
    setPlayingMovie(movie);
    setDetailedMovie(null);
  };

  const handleShowDetails = (movie: Movie) => {
    setDetailedMovie(movie);
  };

  // Profile Selection Screen
  if (!selectedProfile) {
    return (
      <ProfileSelector
        profiles={userProfiles}
        onSelectProfile={handleProfileSelect}
        onManageProfiles={() => console.log('Manage profiles')}
        onAddProfile={() => console.log('Add profile')}
      />
    );
  }

  return (
    <div ref={mainRef} className="min-h-screen bg-[#141414]">
      {/* Navigation */}
      <Navbar
        onProfileClick={() => setSelectedProfile(null)}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection
          movie={heroMovie}
          onPlayClick={() => handlePlayMovie(heroMovie)}
          onInfoClick={() => handleShowDetails(heroMovie)}
        />

        {/* Content Rows */}
        <div className="relative z-10 -mt-32 pb-16 space-y-8">
          {contentRows.map((row) => (
            <ContentRow
              key={row.id}
              title={row.title}
              movies={row.movies}
              onMovieClick={handleShowDetails}
            />
          ))}
        </div>

        {/* FAQ Section */}
        <FAQSection items={faqItems} />

        {/* Footer */}
        <Footer />
      </main>

      {/* Video Player Modal */}
      {playingMovie && (
        <VideoPlayer
          movie={playingMovie}
          onClose={() => setPlayingMovie(null)}
        />
      )}

      {/* Movie Details Modal */}
      {detailedMovie && (
        <MovieDetails
          movie={detailedMovie}
          onClose={() => setDetailedMovie(null)}
          onPlay={() => handlePlayMovie(detailedMovie)}
        />
      )}

      {/* Search Modal */}
      {showSearch && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-start justify-center pt-24"
          onClick={() => setShowSearch(false)}
        >
          <div
            className="w-full max-w-4xl px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 border-b-2 border-white/30 pb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Titles, people, genres"
                className="flex-1 bg-transparent text-2xl md:text-4xl text-white placeholder:text-gray-500 outline-none"
                autoFocus
              />
              <button
                onClick={() => setShowSearch(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Search Results */}
            <div className="mt-8">
              <h3 className="text-gray-400 text-lg mb-4">Popular Searches</h3>
              <div className="flex flex-wrap gap-3">
                {['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance', 'Documentary', 'Animation'].map(
                  (genre) => (
                    <button
                      key={genre}
                      className="px-4 py-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors"
                    >
                      {genre}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
