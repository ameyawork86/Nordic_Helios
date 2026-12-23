import { AiServicesPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("aiServices", "nb");

export default function Page() {
  return <AiServicesPage locale="nb" />;
}
