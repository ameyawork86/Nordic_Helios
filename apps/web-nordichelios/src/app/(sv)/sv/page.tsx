import { HomePage, homeMetadata } from "@/components/pages/home-page";

export const metadata = homeMetadata("sv");

export default function Page() {
  return <HomePage locale="sv" />;
}
