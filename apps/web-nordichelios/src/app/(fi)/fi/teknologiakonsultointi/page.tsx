import { TechConsultingPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("techConsulting", "fi");

export default function Page() {
  return <TechConsultingPage locale="fi" />;
}
