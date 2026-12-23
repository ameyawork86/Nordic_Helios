import { AiServicesPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("aiServices", "da");

export default function Page() {
  return <AiServicesPage locale="da" />;
}
