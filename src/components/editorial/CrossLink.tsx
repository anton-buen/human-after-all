import React from 'react';

interface CrossLinkProps {
  page: number;
  onNavigate: (pageNumber: number) => void;
  children: React.ReactNode;
}

export const CrossLink: React.FC<CrossLinkProps> = ({
  page,
  onNavigate,
  children,
}) => {
  return (
    <a
      href={`#page-${page}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(page);
      }}
      className="font-medium text-mahogany underline decoration-terracotta decoration-dotted underline-offset-2 transition hover:bg-terracotta/15 hover:text-terracotta"
      title={`Jump to Page ${String(page).padStart(2, '0')}`}
    >
      {children}
    </a>
  );
};