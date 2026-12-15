import React from 'react';

interface ReflectionBoxProps {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}

export const ReflectionBox: React.FC<ReflectionBoxProps> = ({
  title,
  eyebrow = 'Personal Disclosure & Self-Awareness',
  children,
}) => {
  return (
    <section className="relative rounded-md border border-terracotta/55 bg-[#F6EFE6] px-4 py-3.5 shadow-2xs">
      {/* Hand-Drawn Botanical & Geometric Corner SVG Accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="pointer-events-none absolute right-2.5 top-2.5 h-10 w-10 text-terracotta/45"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
      >
        <path d="M52 10 C38 12, 26 22, 20 38" strokeLinecap="round" />
        <path d="M38 15 C42 21, 40 27, 33 29 C32 22, 34 17, 38 15 Z" />
        <path d="M28 26 C33 31, 31 37, 24 38 C23 32, 25 28, 28 26 Z" />
        <circle cx="54" cy="10" r="2.2" fill="currentColor" />
        <circle cx="18" cy="42" r="1.8" />
      </svg>

      <div className="mb-1 flex items-center gap-2 pr-10">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-terracotta" />
        <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta">
          {eyebrow}
        </span>
      </div>

      <h3 className="mb-1.5 pr-10 font-display text-[13.5px] font-bold leading-snug text-mahogany">
        {title}
      </h3>

      <div className="space-y-2 font-body text-[11px] leading-[1.52] text-charcoal/95">
        {children}
      </div>
    </section>
  );
};