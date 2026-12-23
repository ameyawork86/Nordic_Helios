import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("privacy", "sv");

export default function Page() {
  return <LegalPage kind="privacy" locale="sv" />;
}
