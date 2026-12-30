import { Link } from "@tanstack/react-router";
import { TEAM_SECTIONS } from "@/data/team";
import { OceanScene, Pearl } from "@/components/ocean/OceanDecor";
import { TeamSection } from "./TeamSection";
import { ZAxisExperience, type ZAxisSlide } from "./ZAxisExperience";
import { Code2, ArrowRight } from "lucide-react";

export function OurTeamPage() {
  const slides: ZAxisSlide[] = TEAM_SECTIONS.map((section, index) => ({
    id: `tier-${index}-${section.role.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    label: section.role.replace("Coordinator", "Coord"),
    depthName: section.title,
    content: (
      <section className="relative flex h-full w-full flex-col overflow-hidden">
        <OceanScene mermaid={index === 0} ship={index === 0} />
        <TeamSection section={section} index={index} />
      </section>
    ),
  }));

  return (
    <main className="relative min-h-[calc(100vh-57px)] w-full overflow-hidden bg-background">
      {/* Page Header Bar */}
      <header className="relative z-30 mx-auto max-w-6xl px-4 pt-4 sm:pt-6 pb-2 text-center">
        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.35em] text-aqua">
          <Pearl size={8} /> LitFest 2026 Crew <Pearl size={8} />
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-gradient-title sm:text-4xl md:text-5xl">
          MEET OUR TEAM
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground">
          The minds, creativity and people behind Literati.
        </p>

        {/* Link to Developers Page with depth zoom effect */}
        <div className="mt-3 flex items-center justify-center">
          <Link
            to="/developers"
            className="glass group inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-pearl transition-all hover:border-aqua/80 hover:text-aqua hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95"
          >
            <Code2 className="h-3.5 w-3.5 text-aqua transition-transform group-hover:rotate-12" />
            <span>Meet the Developers</span>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-aqua" />
          </Link>
        </div>
      </header>

      {/* 3D Z-Axis Scrolling Experience across all 7 Tiers */}
      <ZAxisExperience slides={slides} />
    </main>
  );
}
