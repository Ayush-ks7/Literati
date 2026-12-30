import type { TeamSectionHierarchy, TeamMember } from "@/data/team";
import { Pearl } from "@/components/ocean/OceanDecor";
import { TeamCard } from "./TeamCard";
import { FocusCardsContainer } from "./FocusCardsContainer";

export interface TeamSectionProps {
  section: TeamSectionHierarchy;
  index: number;
}

export function TeamSection({ section, index }: TeamSectionProps) {
  // Determine grid columns based on prominence and number of members
  const getGridClass = () => {
    switch (section.prominence) {
      case "highest":
        return "mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2";
      case "high":
        return "mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3";
      case "elevated":
      case "medium":
        return "grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";
      case "standard":
        return "mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4";
      case "compact":
        return "grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";
      case "compact-grid":
        return "grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";
      default:
        return "grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";
    }
  };

  return (
    <div className="relative flex h-full w-full flex-col px-4 py-4 sm:py-6">
      {/* Section Header */}
      <div className="mb-6 text-center">
        <div className="mb-2 flex items-center justify-center gap-2">
          <Pearl size={8} />
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-aqua">
            Tier 0{index + 1}
          </span>
          <Pearl size={8} />
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-pearl sm:text-3xl md:text-4xl text-gradient-title">
          {section.title}
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
          {section.subtitle}
        </p>

        {/* Elegant glowing separator */}
        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="h-px w-16 bg-gradient-to-r from-transparent via-aqua/50 to-transparent" />
          <Pearl size={6} />
          <span className="h-px w-16 bg-gradient-to-r from-transparent via-aqua/50 to-transparent" />
        </div>
      </div>

      {/* Scrollable member grid */}
      <div className="scrollable-content relative mx-auto flex-1 w-full max-w-6xl overflow-y-auto px-1 sm:px-2 pb-16">
        <FocusCardsContainer<TeamMember>
          items={section.members}
          gridClassName={getGridClass()}
          renderItem={(
            member,
            _idx,
            isFocused,
            isBlurred,
            { onHover, onLeave, onSelect },
          ) => (
            <TeamCard
              member={member}
              prominence={section.prominence}
              isFocused={isFocused}
              isBlurred={isBlurred}
              onHover={onHover}
              onLeave={onLeave}
              onSelect={onSelect}
            />
          )}
        />
      </div>
    </div>
  );
}
