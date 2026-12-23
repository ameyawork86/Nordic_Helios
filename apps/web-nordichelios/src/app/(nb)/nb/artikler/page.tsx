import { InsightsListing, insightsMetadata } from "@/components/pages/insights-pages";

export const metadata = insightsMetadata("nb");

export default function Page() {
  return <InsightsListing locale="nb" />;
}
