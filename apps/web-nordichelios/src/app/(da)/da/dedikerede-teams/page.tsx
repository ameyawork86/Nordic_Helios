import { DedicatedTeamsPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("dedicatedTeams", "da");

export default function Page() {
  return <DedicatedTeamsPage locale="da" />;
}
