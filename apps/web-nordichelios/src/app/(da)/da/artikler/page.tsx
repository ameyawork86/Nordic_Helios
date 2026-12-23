import { InsightsListing, insightsMetadata } from "@/components/pages/insights-pages";

export const metadata = insightsMetadata("da");

export default function Page() {
  return <InsightsListing locale="da" />;
}
