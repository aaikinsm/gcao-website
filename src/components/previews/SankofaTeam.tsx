"use client";

import { useState } from "react";
import { SiteImage } from "@/components/shared/SiteImage";
import { sankofaThemes, type SankofaTheme } from "@/components/previews/sankofaTheme";
import { siteContent } from "@/lib/content";
import { siteImages } from "@/lib/images";

const display = { fontFamily: "var(--font-sankofa), sans-serif" };

interface SankofaTeamProps {
  theme: SankofaTheme;
}

type TeamMember = {
  name: string;
  role?: string;
  image?: string;
  alt?: string;
};

const TITLE_SKIP = new Set(["dr", "mr", "mrs", "ms", "alhaji"]);

function columnClass(columns: number) {
  if (columns >= 4) return "grid-cols-2 lg:grid-cols-4";
  if (columns === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  return "grid-cols-1 sm:grid-cols-2";
}

function memberInitials(name: string) {
  const parts = name
    .replace(/\./g, "")
    .split(/\s+/)
    .filter((part) => part && !TITLE_SKIP.has(part.toLowerCase()));
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function KentePlaceholder({
  name,
  overlay,
  className,
  initialsClassName,
  showInitials = true,
}: {
  name: string;
  overlay: string;
  className?: string;
  initialsClassName?: string;
  showInitials?: boolean;
}) {
  const positioned = /(?:^|\s)(?:absolute|fixed|sticky)(?:\s|$)/.test(className ?? "");
  return (
    <div className={`${positioned ? "" : "relative"} overflow-hidden ${className ?? ""}`}>
      <SiteImage
        src={siteImages.aboutKente.src}
        alt=""
        className="absolute inset-0"
        overlay={overlay}
        sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
      />
      {showInitials ? (
        <span
          className={`absolute inset-0 z-10 flex items-center justify-center font-semibold tracking-wide ${initialsClassName ?? "text-2xl text-[#EFEDE4] md:text-3xl"}`}
          style={display}
          aria-hidden
        >
          {memberInitials(name)}
        </span>
      ) : null}
    </div>
  );
}

function MemberAvatar({
  member,
  overlay,
  initialsClassName,
}: {
  member: TeamMember;
  overlay: string;
  initialsClassName: string;
}) {
  if (member.image) {
    return (
      <SiteImage
        src={member.image}
        alt={member.alt ?? member.name}
        className="h-14 w-14 shrink-0 rounded-full"
        sizes="56px"
      />
    );
  }

  return (
    <KentePlaceholder
      name={member.name}
      overlay={overlay}
      className="h-14 w-14 shrink-0 rounded-full"
      initialsClassName={initialsClassName}
    />
  );
}

function RoleLine({ role, className }: { role?: string; className: string }) {
  if (!role) return null;
  return (
    <p className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${className}`}>
      {role}
    </p>
  );
}

export function SankofaTeam({ theme }: SankofaTeamProps) {
  const t = sankofaThemes[theme];
  const isLight = theme === "light";
  const groups = siteContent.about.teamGroups;
  const [activeId, setActiveId] = useState(groups[0].id);
  const active = groups.find((group) => group.id === activeId) ?? groups[0];
  const chipHover = isLight
    ? "hover:border-[#006B3F] hover:text-[#006B3F]"
    : "hover:border-[#FCD116] hover:text-[#FCD116]";
  const chipActive = isLight
    ? "border-[#006B3F] bg-[#006B3F] text-white"
    : "border-[#FCD116] bg-[#FCD116] text-[#06110D]";

  return (
    <div>
      <div role="tablist" aria-label="Leadership groups" className="mt-10 flex flex-wrap gap-3">
        {groups.map((group) => {
          const selected = group.id === active.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              id={`team-tab-${group.id}`}
              aria-selected={selected}
              aria-controls={`team-panel-${group.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(group.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                selected ? chipActive : `${t.panelBorder} ${chipHover}`
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      {groups.map((group) => {
        const isList = "layout" in group && group.layout === "list";
        return (
          <div
            key={group.id}
            role="tabpanel"
            id={`team-panel-${group.id}`}
            aria-labelledby={`team-tab-${group.id}`}
            hidden={group.id !== active.id}
            className="mt-10"
          >
            {isList ? (
              <ul className="grid list-none gap-3 sm:grid-cols-2">
                {group.members.map((raw) => {
                  const member = raw as TeamMember;
                  return (
                    <li
                      key={member.name}
                      className={`flex items-center gap-4 rounded-2xl border px-4 py-3 ${t.card} ${t.panelBorder}`}
                    >
                      <MemberAvatar
                        member={member}
                        overlay={t.kenteOverlay}
                        initialsClassName={
                          isLight ? "text-sm text-[#06110D]" : "text-sm text-[#EFEDE4]"
                        }
                      />
                      <div className="min-w-0">
                        <p className="font-semibold tracking-tight" style={display}>
                          {member.name}
                        </p>
                        <RoleLine role={member.role} className={t.eyebrow} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className={`grid list-none gap-x-8 gap-y-8 ${columnClass(group.columns)}`}>
                {group.members.map((raw) => {
                  const member = raw as TeamMember;
                  return (
                    <li key={member.name}>
                      {member.image ? (
                        <SiteImage
                          src={member.image}
                          alt={member.alt ?? member.name}
                          className="mb-4 aspect-[3/4] overflow-hidden rounded-3xl"
                          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw"
                        />
                      ) : (
                        <KentePlaceholder
                          name={member.name}
                          overlay={t.kenteOverlay}
                          className="mb-4 aspect-[3/4] overflow-hidden rounded-3xl"
                          showInitials={false}
                        />
                      )}
                      <p className="font-semibold tracking-tight" style={display}>
                        {member.name}
                      </p>
                      <RoleLine role={member.role} className={t.eyebrow} />
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
