import { HomePage, homeMetadata } from "@/components/pages/home-page";

export const metadata = homeMetadata("nb");

export default function Page() {
  return <HomePage locale="nb" />;
}
