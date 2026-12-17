/** @jsxImportSource @/lib/tx */
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { CampaignBlock } from "@/components/site/CampaignBlock";
import { PartnerCta } from "@/components/site/PartnerCta";

export const Route = createFileRoute("/campagne")({
  head: ({ match }) =>
    pageHead(
      "Campagne de contribution SidraStart",
      "Comptes à rebours officiels : fin des candidatures le 30 janvier 2027, clôture de la campagne SidraStart le 22 février 2027.",
      "/campagne", match.context.lang,
    ),
  component: () => (
    <>
      <CampaignBlock headingLevel="h1" />
      <PartnerCta />
    </>
  ),
});
