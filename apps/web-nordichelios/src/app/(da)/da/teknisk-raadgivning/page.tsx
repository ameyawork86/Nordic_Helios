import { TechConsultingPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("techConsulting", "da");

export default function Page() {
  return <TechConsultingPage locale="da" />;
}
