import { Link } from "@tanstack/react-router";
import { developers } from "@/data/developers";
import { OceanScene, Pearl } from "@/components/ocean/OceanDecor";
import { DeveloperCard } from "./DeveloperCard";
import { FocusCardsContainer } from "./FocusCardsContainer";
import { ZAxisExperience, type ZAxisSlide } from "./ZAxisExperience";
import { ArrowLeft, Sparkles } from "lucide-react";

export function DevelopersPage() {
  const cohortOne = developers.slice(0, 5);
  const cohortTwo = developers.slice(5, 10);

  const renderCohort = (items: typeof developers, startIndex: number) => (
    <div className="scrollable-content relative mx-auto flex-1 w-full max-w-6xl overflow-y-auto px-2 sm:px-4 pb-16">
      <FocusCardsContainer
        items={items}
        gridClassName="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        renderItem={(
          developer,
          idx,
          isFocused,
          isBlurred,
          { onHover, onLeave, onSelect },
        ) => (
          <DeveloperCard
            developer={developer}
            index={startIndex + idx}
            isFocused={isFocused}
            isBlurred={isBlurred}
            onHover={onHover}
            onLeave={onLeave}
            onSelect={onSelect}
          />
        )}
      />
    </div>
  );

  const slides: ZAxisSlide[] = [
    {
      id: "dev-cohort-1",
      label: "Engineers I",
      depthName: "Primary Architecture & Frontend",
      content: (
        <section className="relative flex h-full w-full flex-col overflow-hidden px-4 py-4 sm:py-6">
          <OceanScene mermaid={true} ship={false} />
          <div className="mb-6 text-center">
            <div className="mb-2 flex items-center justify-center gap-2">
              <Pearl size={8} />
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-aqua">
                Deployment Node 01
              </span>
              <Pearl size={8} />
            </div>
            <h2 className="font-display text-2xl font-bold text-pearl sm:text-3xl text-gradient-title">
              Interface & Experience Architects
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Crafting interactive flows, 3D spatial depths, and fluid motion
            </p>
          </div>
          {renderCohort(cohortOne, 0)}
        </section>
      ),
    },
    {
      id: "dev-cohort-2",
      label: "Engineers II",
      depthName: "Systems & Interactive Features",
      content: (
        <section className="relative flex h-full w-full flex-col overflow-hidden px-4 py-4 sm:py-6">
          <OceanScene mermaid={false} ship={true} />
          <div className="mb-6 text-center">
            <div className="mb-2 flex items-center justify-center gap-2">
              <Pearl size={8} />
              <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-aqua">
                Deployment Node 02
              </span>
              <Pearl size={8} />
            </div>
            <h2 className="font-display text-2xl font-bold text-pearl sm:text-3xl text-gradient-title">
              Systems & Creative Engineering
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
              Powering performance, particle engines, and festival
              infrastructure
            </p>
          </div>
          {renderCohort(cohortTwo, 5)}
        </section>
      ),
    },
  ];

  return (
    <main className="relative min-h-[calc(100vh-57px)] w-full overflow-hidden bg-background">
      {/* Page Header Bar */}
      <header className="relative z-30 mx-auto max-w-6xl px-4 pt-4 sm:pt-6 pb-2 text-center">
        {/* Back to Our Team Link */}
        <div className="mb-3 flex items-center justify-center">
          <Link
            to="/team"
            className="glass group inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-pearl transition-all hover:border-aqua/80 hover:text-aqua hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Our Team</span>
          </Link>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.35em] text-aqua">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Code & Creation</span>
          <Sparkles className="h-3.5 w-3.5" />
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-gradient-title sm:text-4xl md:text-5xl">
          THE MINDS BEHIND THE EXPERIENCE
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
          Meet the developers who brought the digital world of Literati to life.
        </p>
      </header>

      {/* 3D Z-Axis Experience with Zoom Controls */}
      <ZAxisExperience slides={slides} />
    </main>
  );
}
