import { DedicatedTeamsPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("dedicatedTeams", "fi");

export default function Page() {
  return <DedicatedTeamsPage locale="fi" />;
}
