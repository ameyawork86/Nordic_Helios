import { DedicatedTeamsPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("dedicatedTeams", "nb");

export default function Page() {
  return <DedicatedTeamsPage locale="nb" />;
}
