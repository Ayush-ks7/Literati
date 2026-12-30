import { createFileRoute } from "@tanstack/react-router";
import { DevelopersPage } from "@/components/team/DevelopersPage";

export const Route = createFileRoute("/developers")({
  head: () => ({
    meta: [
      {
        title: "The Minds Behind the Experience — LitFest: Blue Pulse",
      },
      {
        name: "description",
        content:
          "Meet the developers who brought the digital world of Literati to life.",
      },
      {
        property: "og:title",
        content: "The Minds Behind the Experience — LitFest: Blue Pulse",
      },
      {
        property: "og:description",
        content:
          "Meet the developers who brought the digital world of Literati to life.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DevelopersPage,
});
