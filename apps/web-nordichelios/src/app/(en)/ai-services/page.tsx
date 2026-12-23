import { AiServicesPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("aiServices", "en");

export default function Page() {
  return <AiServicesPage locale="en" />;
}
