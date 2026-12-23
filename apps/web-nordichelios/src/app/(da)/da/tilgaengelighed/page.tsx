import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("accessibility", "da", "Accessibility statement");

export default function Page() {
  return <StubPage locale="da" title="Accessibility statement" titleLang="en" />;
}
