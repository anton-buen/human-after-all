import React from 'react';
import { getMemberGithubUrl } from '../../data/frontMatterData';

interface ArticleHeaderProps {
  unitBadge: string;
  title: string;
  subtitle?: string;
  author: string;
  role: string;
}

export const ArticleHeader: React.FC<ArticleHeaderProps> = ({
  unitBadge,
  title,
  subtitle,
  author,
  role,
}) => {
  const githubUrl = getMemberGithubUrl(author);

  return (
    <header className="mb-4 border-b border-mahogany/20 pb-3.5">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="inline-block rounded-xs bg-mahogany px-2 py-0.5 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-cream">
          {unitBadge}
        </span>
        <span className="h-px flex-1 bg-terracotta/40" />
      </div>

      <h1 className="font-display text-[24px] font-bold leading-[1.18] tracking-tight text-mahogany">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-1.5 font-body text-[12.5px] italic leading-[1.45] text-charcoal/80">
          {subtitle}
        </p>
      )}

      {/* Mandatory Rubric Attribution Byline */}
      <div className="mt-2.5 flex items-center justify-between font-sans text-[10.5px] text-charcoal/85">
        <div>
          <span className="uppercase tracking-wider text-mahogany/65">By </span>
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group transition hover:text-terracotta hover:underline decoration-terracotta/70 underline-offset-2"
            >
              <strong className="font-semibold text-mahogany group-hover:text-terracotta">
                {author}
              </strong>
            </a>
          ) : (
            <strong className="font-semibold text-mahogany">{author}</strong>
          )}
          <span className="mx-1.5 text-terracotta">•</span>
          <span className="text-charcoal/75">{role}</span>
        </div>
        <span className="font-sans text-[9.5px] uppercase tracking-[0.14em] text-terracotta font-semibold">
          Feature &amp; Self-Analysis
        </span>
      </div>
    </header>
  );
};