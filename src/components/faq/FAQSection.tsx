import { useState, useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';
import type { FAQItem } from '@/types';
import gsap from 'gsap';

interface FAQSectionProps {
  items: FAQItem[];
}

function FAQAccordionItem({ item, isOpen, onToggle }: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current && answerRef.current) {
      if (isOpen) {
        gsap.to(contentRef.current, {
          height: answerRef.current.offsetHeight,
          duration: 0.4,
          ease: 'power2.out',
        });
      } else {
        gsap.to(contentRef.current, {
          height: 0,
          duration: 0.3,
          ease: 'power2.in',
        });
      }
    }
  }, [isOpen]);

  return (
    <div className="faq-item">
      <button
        onClick={onToggle}
        className="faq-question group"
      >
        <span className="text-white text-lg md:text-xl">{item.question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
          <Plus className="w-8 h-8 text-white" />
        </span>
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden"
        style={{ height: 0 }}
      >
        <div ref={answerRef} className="faq-answer">
          {item.answer}
        </div>
      </div>
    </div>
  );
}

export function FAQSection({ items }: FAQSectionProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target.querySelectorAll('.faq-item'),
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: 'power2.out',
              }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 px-4 md:px-12 lg:px-16 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-2">
        {items.map((item) => (
          <FAQAccordionItem
            key={item.id}
            item={item}
            isOpen={openItem === item.id}
            onToggle={() => setOpenItem(openItem === item.id ? null : item.id)}
          />
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 text-center">
        <p className="text-lg text-white mb-4">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 px-4 py-3 bg-black/50 border border-gray-600 rounded-md text-white placeholder:text-gray-400 focus:outline-none focus:border-white"
          />
          <button className="px-8 py-3 bg-[#E50914] text-white font-semibold rounded-md hover:bg-[#f40612] transition-colors flex items-center justify-center gap-2">
            Get Started
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
