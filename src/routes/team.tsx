import { createFileRoute } from "@tanstack/react-router";
import { OurTeamPage } from "@/components/team/OurTeamPage";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Meet Our Team — LitFest: Blue Pulse" },
      {
        name: "description",
        content: "The minds, creativity and people behind Literati.",
      },
      { property: "og:title", content: "Meet Our Team — LitFest: Blue Pulse" },
      {
        property: "og:description",
        content: "The minds, creativity and people behind Literati.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OurTeamPage,
});
