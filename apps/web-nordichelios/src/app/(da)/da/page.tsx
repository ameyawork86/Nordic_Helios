import { HomePage, homeMetadata } from "@/components/pages/home-page";

export const metadata = homeMetadata("da");

export default function Page() {
  return <HomePage locale="da" />;
}
