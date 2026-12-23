import { DedicatedTeamsPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("dedicatedTeams", "sv");

export default function Page() {
  return <DedicatedTeamsPage locale="sv" />;
}
