import { HowWeWorkPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("howWeWork", "da");

export default function Page() {
  return <HowWeWorkPage locale="da" />;
}
