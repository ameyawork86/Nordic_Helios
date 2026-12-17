import { DedicatedTeamsPage, serviceMetadata } from "@/components/pages/service-pages";

export const metadata = serviceMetadata("dedicatedTeams", "en");

export default function Page() {
  return <DedicatedTeamsPage locale="en" />;
}
