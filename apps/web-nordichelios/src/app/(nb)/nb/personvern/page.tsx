import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("privacy", "nb");

export default function Page() {
  return <LegalPage kind="privacy" locale="nb" />;
}
