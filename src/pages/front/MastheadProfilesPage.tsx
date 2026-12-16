import React, { useState } from 'react';
import { MagazinePage } from '../../components/layout/MagazinePage';
import {
  EDITORIAL_BOARD_PROFILES,
  EditorialMemberProfile,
} from '../../data/frontMatterData';

interface MastheadProfilesPageProps {
  onNavigate: (pageNumber: number) => void;
}

const AVATAR_EXTS = ['jpg', 'jpeg', 'png', 'webp'] as const;

const ProfileAvatar: React.FC<{ member: EditorialMemberProfile }> = ({
  member,
}) => {
  const [extIndex, setExtIndex] = useState(0);
  const basePath = member.avatarPath.replace(/\.(jpg|jpeg|png|webp)$/i, '');

  if (extIndex < AVATAR_EXTS.length) {
    return (
      <img
        src={`${basePath}.${AVATAR_EXTS[extIndex]}`}
        alt={member.fullName}
        onError={() => setExtIndex((i) => i + 1)}
        className="h-11 w-11 shrink-0 rounded-full border border-terracotta/60 object-cover"
      />
    );
  }

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-terracotta/60 bg-mahogany font-display text-xs font-bold text-cream">
      {member.initials}
    </div>
  );
};

export const MastheadProfilesPage: React.FC<MastheadProfilesPageProps> = ({
  onNavigate,
}) => {
  const [leadEditor, ...boardMembers] = EDITORIAL_BOARD_PROFILES;

  return (
    <MagazinePage
      pageNumber={3}
      sectionTitle="Front Matter • Editorial Masthead & Peer Profiles"
      footerLeft="UST College of Science • Department of Computer Sciences (3CSC)"
    >
      <div className="flex h-full flex-col gap-3 print:pb-7">
        {/* Top Masthead Banner */}
        <div className="flex items-end justify-between border-b border-mahogany/20 pb-2">
          <div>
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-terracotta">
              The People Behind the Publication
            </span>
            <h1 className="mt-0.5 font-display text-[21px] font-bold text-mahogany">
              Editorial Masthead &amp; Peer Profiles
            </h1>
          </div>
          <div className="text-right font-sans text-[9.5px] leading-tight text-mahogany/80">
            <p className="font-semibold text-mahogany">
              F-ELECK: Personality Development • AY 2026–2027 (1st Sem)
            </p>
            <p>SOUP Facilitator: Inst. Lowel Urian, MAEd • Section 3CSC</p>
          </div>
        </div>

        {/* Lead Editor Card */}
        <div className="rounded-md border border-terracotta/55 bg-[#F6EFE6] p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <ProfileAvatar member={leadEditor} />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-[13.5px] font-bold text-mahogany">
                    <a
                      href={leadEditor.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={`View @${leadEditor.githubHandle} on GitHub`}
                      className="transition hover:text-terracotta hover:underline decoration-terracotta/70 underline-offset-2"
                    >
                      {leadEditor.fullName}
                    </a>
                  </h2>
                  <span className="rounded-sm bg-mahogany px-2 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.14em] text-cream">
                    {leadEditor.role}
                  </span>
                </div>
                <p className="mt-1 font-sans text-[9.8px] text-mahogany/85">
                  <strong>Board Mandate:</strong>{' '}
                  {leadEditor.operationalMandate}
                </p>
                <p className="mt-1 font-body text-[10.2px] italic leading-snug text-charcoal/90">
                  {leadEditor.bioPlaceholder}
                </p>
              </div>
            </div>
            <div className="shrink-0 text-right font-sans">
              <a
                href={`#page-${leadEditor.startPage}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(leadEditor.startPage);
                }}
                className="inline-block rounded bg-terracotta px-2.5 py-1 text-[9px] font-bold text-white hover:bg-mahogany"
              >
                Pages {leadEditor.pageRange}
              </a>
              <p className="mt-1.5 text-[8.8px] font-semibold text-mahogany/75">
                {leadEditor.signatureStrength}
              </p>
            </div>
          </div>
        </div>

        {/* 6 Remaining Board Members Stretching Cleanly via flex-1 */}
        <div className="grid flex-1 grid-cols-2 grid-rows-3 gap-2.5">
          {boardMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col gap-1.5 rounded-md border border-mahogany/20 bg-white/80 p-2.5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ProfileAvatar member={member} />
                    <div>
                      <h3 className="font-display text-[12px] font-bold leading-tight text-mahogany">
                        <a
                          href={member.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`View @${member.githubHandle} on GitHub`}
                          className="transition hover:text-terracotta hover:underline decoration-terracotta/70 underline-offset-2"
                        >
                          {member.fullName}
                        </a>
                      </h3>
                      <p className="mt-0.5 font-sans text-[8.5px] font-bold uppercase tracking-[0.12em] text-terracotta">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`#page-${member.startPage}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(member.startPage);
                    }}
                    className="shrink-0 rounded bg-mahogany/10 px-2 py-0.5 font-sans text-[8.8px] font-bold text-mahogany hover:bg-terracotta hover:text-white"
                  >
                    P. {member.pageRange}
                  </a>
                </div>

                <p className="mt-1 font-sans text-[9.4px] leading-[1.4] text-mahogany/85">
                  <strong>Role:</strong> {member.operationalMandate}
                </p>
                <p className="mt-1 font-body text-[9.8px] italic leading-[1.42] text-charcoal/85">
                  {member.bioPlaceholder}
                </p>
              </div>

              <div className="flex min-w-0 items-start justify-between gap-2 border-t border-mahogany/10 pt-1 font-sans text-[8.8px]">
                <span className="min-w-0 flex-1 break-words font-medium leading-snug text-mahogany/75">
                  Feature: <em>{member.featureTitle}</em>
                </span>
                <span className="max-w-[35%] shrink-0 text-right font-semibold leading-tight text-terracotta">
                  {member.signatureStrength}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interpersonal Synergy & Verified Equal Contribution Bar */}
        <div className="rounded-md border border-mahogany/25 bg-mahogany px-3.5 py-2.5 text-cream">
          <div className="flex items-center justify-between">
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-terracotta">
              Interpersonal Synergy &amp; Verified Equal Contribution
            </span>
            <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-cream/75">
              7 Authors × 4 Pages Each = 28 Core Feature Pages
            </span>
          </div>
          <p className="mt-1 font-body text-[10px] leading-[1.44] text-cream/90">
            Every board member fulfilled a dual mandate: authoring an equal
            four-page spread combining empirical theory, first-person
            self-disclosure, and structured growth roadmaps, then executing
            their specialized operational role across peer copyediting, custom
            illustration, interactive gamification, and print-to-PDF engineering.
          </p>
        </div>
      </div>
    </MagazinePage>
  );
};