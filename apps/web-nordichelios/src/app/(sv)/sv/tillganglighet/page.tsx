import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("accessibility", "sv", "Accessibility statement");

export default function Page() {
  return <StubPage locale="sv" title="Accessibility statement" titleLang="en" />;
}
