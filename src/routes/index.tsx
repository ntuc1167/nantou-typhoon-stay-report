import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "南投縣學校颱風期間留宿填報系統" },
      {
        name: "description",
        content:
          "南投縣教育處颱風應變留宿登記系統，供各級學校教職員線上填報留宿資訊。",
      },
      { property: "og:title", content: "南投縣學校颱風期間留宿填報系統" },
      {
        property: "og:description",
        content: "南投縣教育處颱風應變留宿登記系統，供各級學校教職員線上填報留宿資訊。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/app.html"
      title="南投縣學校颱風期間留宿填報系統"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: 0,
      }}
    />
  );
}
