import { useState } from 'react';
import { Globe } from 'lucide-react';

const footerLinks = [
  {
    title: 'FAQ',
    href: '#',
  },
  {
    title: 'Help Center',
    href: '#',
  },
  {
    title: 'Account',
    href: '#',
  },
  {
    title: 'Media Center',
    href: '#',
  },
  {
    title: 'Investor Relations',
    href: '#',
  },
  {
    title: 'Jobs',
    href: '#',
  },
  {
    title: 'Ways to Watch',
    href: '#',
  },
  {
    title: 'Terms of Use',
    href: '#',
  },
  {
    title: 'Privacy',
    href: '#',
  },
  {
    title: 'Cookie Preferences',
    href: '#',
  },
  {
    title: 'Corporate Information',
    href: '#',
  },
  {
    title: 'Contact Us',
    href: '#',
  },
  {
    title: 'Speed Test',
    href: '#',
  },
  {
    title: 'Legal Notices',
    href: '#',
  },
  {
    title: 'Only on Netflix',
    href: '#',
  },
];

export function Footer() {
  const [language, setLanguage] = useState('en');

  return (
    <footer className="bg-[#141414] py-16 px-4 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Social Links */}
        <div className="mb-8">
          <p className="text-gray-400 mb-4">
            Questions? Call{' '}
            <a href="tel:1-800-012-674" className="hover:underline">
              1-800-012-674
            </a>
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {footerLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="text-gray-400 text-sm hover:underline"
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* Language Selector */}
        <div className="mb-8">
          <div className="relative inline-block">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="appearance-none bg-transparent border border-gray-600 rounded-md px-10 py-2 pr-8 text-gray-400 text-sm focus:outline-none focus:border-white cursor-pointer"
            >
              <option value="en" className="bg-black">English</option>
              <option value="es" className="bg-black">Español</option>
              <option value="fr" className="bg-black">Français</option>
              <option value="de" className="bg-black">Deutsch</option>
              <option value="it" className="bg-black">Italiano</option>
              <option value="pt" className="bg-black">Português</option>
              <option value="ja" className="bg-black">日本語</option>
              <option value="ko" className="bg-black">한국어</option>
              <option value="zh" className="bg-black">中文</option>
            </select>
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          Netflix Clone - Built for educational purposes
        </p>
      </div>
    </footer>
  );
}
