import { TechConsultingPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("techConsulting", "nb");

export default function Page() {
  return <TechConsultingPage locale="nb" />;
}
