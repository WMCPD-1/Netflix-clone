import { useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import type { UserProfile } from '@/types';
import gsap from 'gsap';

interface ProfileSelectorProps {
  profiles: UserProfile[];
  onSelectProfile: (profile: UserProfile) => void;
  onManageProfiles: () => void;
  onAddProfile: () => void;
}

export function ProfileSelector({
  profiles,
  onSelectProfile,
  onManageProfiles,
  onAddProfile,
}: ProfileSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll('.profile-card');
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
        }
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center p-4">
      <div ref={containerRef} className="text-center">
        <h1 className="text-3xl md:text-5xl font-normal text-white mb-12">
          Who's watching?
        </h1>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              onClick={() => onSelectProfile(profile)}
              className="profile-card group flex flex-col items-center gap-4"
            >
              <div className="relative w-24 h-24 md:w-36 md:h-36 rounded-md overflow-hidden group-hover:ring-4 group-hover:ring-white transition-all duration-200">
                {profile.isKids ? (
                  <div className="w-full h-full bg-[#0072CE] flex items-center justify-center">
                    <span className="text-4xl md:text-6xl font-bold text-white">
                      {profile.name.charAt(0)}
                    </span>
                  </div>
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, #${Math.floor(Math.random() * 16777215).toString(16)} 0%, #${Math.floor(Math.random() * 16777215).toString(16)} 100%)`,
                    }}
                  >
                    <span className="text-4xl md:text-6xl font-bold text-white">
                      {profile.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              <span className="text-gray-500 group-hover:text-white transition-colors text-lg md:text-xl">
                {profile.name}
              </span>
            </button>
          ))}

          {/* Add Profile Button */}
          <button
            onClick={onAddProfile}
            className="profile-card group flex flex-col items-center gap-4"
          >
            <div className="w-24 h-24 md:w-36 md:h-36 rounded-md border-2 border-gray-600 flex items-center justify-center group-hover:border-white transition-all duration-200">
              <Plus className="w-12 h-12 md:w-16 md:h-16 text-gray-600 group-hover:text-white transition-colors" />
            </div>
            <span className="text-gray-500 group-hover:text-white transition-colors text-lg md:text-xl">
              Add Profile
            </span>
          </button>
        </div>

        {/* Manage Profiles Button */}
        <button
          onClick={onManageProfiles}
          className="px-8 py-2 border border-gray-600 text-gray-500 hover:text-white hover:border-white transition-all duration-200 uppercase tracking-widest text-sm"
        >
          Manage Profiles
        </button>
      </div>
    </div>
  );
}
