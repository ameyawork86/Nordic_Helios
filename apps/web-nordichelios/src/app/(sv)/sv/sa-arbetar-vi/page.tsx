import { HowWeWorkPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("howWeWork", "sv");

export default function Page() {
  return <HowWeWorkPage locale="sv" />;
}
