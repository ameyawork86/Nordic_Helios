import { AiServicesPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("aiServices", "sv");

export default function Page() {
  return <AiServicesPage locale="sv" />;
}
