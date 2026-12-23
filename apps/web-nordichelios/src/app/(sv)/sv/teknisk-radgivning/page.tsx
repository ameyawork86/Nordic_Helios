import { TechConsultingPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("techConsulting", "sv");

export default function Page() {
  return <TechConsultingPage locale="sv" />;
}
