import { LegalPage, legalMetadata } from "@/components/pages/legal-page";

export const metadata = legalMetadata("cookies", "nb");

export default function Page() {
  return <LegalPage kind="cookies" locale="nb" />;
}
