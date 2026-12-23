import { HowWeWorkPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("howWeWork", "nb");

export default function Page() {
  return <HowWeWorkPage locale="nb" />;
}
