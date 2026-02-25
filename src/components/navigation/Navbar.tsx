import { useState, useEffect } from 'react';
import { Search, Bell, User, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onProfileClick: () => void;
}

const navLinks = [
  { label: 'Home', href: '#', active: true },
  { label: 'TV Shows', href: '#shows' },
  { label: 'Movies', href: '#movies' },
  { label: 'New & Popular', href: '#new' },
  { label: 'My List', href: '#list' },
];

export function Navbar({ onProfileClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#141414]'
          : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-8">
          {/* Netflix Logo */}
          <a href="#" className="flex-shrink-0">
            <svg
              viewBox="0 0 111 30"
              className="h-6 md:h-8 w-auto fill-[#E50914]"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M105.062 14.28L111 30c-1.75-.25-3.499-.563-5.28-.845l-3.345-8.686-3.437 7.969c-1.687-.282-3.344-.376-5.031-.595l6.031-13.75L94.468 0h5.063l3.062 7.874L105.875 0h5.124l-5.937 14.28zM90.47 0h-4.594v27.25c1.5.094 3.062.156 4.594.343V0zm-8.563 26.937c-4.187-.281-8.375-.53-12.656-.625V0h4.687v21.875c2.688.062 5.375.28 7.969.405v4.657zM64.25 10.657v4.687h-6.406V26H53.22V0h13.125v4.687h-8.5v5.97h6.406zm-18.906-5.97V26.25c-1.563 0-3.156 0-4.688.062V4.687H35.97V0h13.374v4.687h-4V.001zm-19.344 0h4.688v19.687h6.438v4.687H25.999V0zm-8.469 0v21.406H11.28V0h6.25zm-8.469 0v4.687H0V0h9.062z" />
            </svg>
          </a>

          {/* Navigation Links - Desktop */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`nav-link ${link.active ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* Search */}
          <div className="relative">
            {showSearch ? (
              <div className="flex items-center bg-black/80 border border-white/30 rounded-md px-3 py-1 animate-fade-in">
                <Search className="w-5 h-5 text-white" />
                <input
                  type="text"
                  placeholder="Titles, people, genres"
                  className="bg-transparent border-none outline-none text-white text-sm ml-2 w-40 md:w-64 placeholder:text-gray-400"
                  autoFocus
                  onBlur={() => setShowSearch(false)}
                />
              </div>
            ) : (
              <button
                onClick={() => setShowSearch(true)}
                className="text-white hover:text-gray-300 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="relative text-white hover:text-gray-300 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E50914] rounded-full text-xs flex items-center justify-center">
              3
            </span>
          </button>

          {/* Profile */}
          <button
            onClick={onProfileClick}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded bg-[#E50914] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <ChevronDown className="w-4 h-4 text-white group-hover:rotate-180 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </nav>
  );
}
