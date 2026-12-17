import { HowWeWorkPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("howWeWork", "fi");

export default function Page() {
  return <HowWeWorkPage locale="fi" />;
}
