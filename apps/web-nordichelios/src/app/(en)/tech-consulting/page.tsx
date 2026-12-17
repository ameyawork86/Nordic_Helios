import { TechConsultingPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("techConsulting", "en");

export default function Page() {
  return <TechConsultingPage locale="en" />;
}
