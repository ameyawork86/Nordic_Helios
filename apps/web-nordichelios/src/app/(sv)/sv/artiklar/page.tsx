import { InsightsListing, insightsMetadata } from "@/components/pages/insights-pages";

export const metadata = insightsMetadata("sv");

export default function Page() {
  return <InsightsListing locale="sv" />;
}
