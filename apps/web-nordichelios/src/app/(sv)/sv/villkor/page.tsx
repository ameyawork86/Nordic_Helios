import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("terms", "sv");

export default function Page() {
  return <LegalPage kind="terms" locale="sv" />;
}
