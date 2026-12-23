import { AiServicesPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("aiServices", "fi");

export default function Page() {
  return <AiServicesPage locale="fi" />;
}
