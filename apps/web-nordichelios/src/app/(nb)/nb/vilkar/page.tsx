import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("terms", "nb");

export default function Page() {
  return <LegalPage kind="terms" locale="nb" />;
}
