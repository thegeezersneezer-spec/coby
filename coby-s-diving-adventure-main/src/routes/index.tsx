import { createFileRoute } from "@tanstack/react-router";
import { TidelessExperience } from "@/components/tideless/TidelessExperience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Tideless Hollow — A scroll story about vanishing water" },
      {
        name: "description",
        content:
          "Scroll through Coby's world as the water disappears. A dark, immersive story about SDG 6 and SDG 14 — because this isn't a simulation, it's tomorrow.",
      },
      { property: "og:title", content: "The Tideless Hollow" },
      {
        property: "og:description",
        content:
          "A scroll-driven story of a world running dry. Discover solutions for SDG 6 and SDG 14.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "The Tideless Hollow" },
      {
        name: "twitter:description",
        content:
          "Scroll through Coby's world as the water disappears. This isn't a simulation — it's tomorrow.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <TidelessExperience />;
}
