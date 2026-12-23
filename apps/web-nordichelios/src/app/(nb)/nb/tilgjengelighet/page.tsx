import { StubPage, stubMetadata } from "@/components/site/stub-page";

export const metadata = stubMetadata("accessibility", "nb", "Accessibility statement");

export default function Page() {
  return <StubPage locale="nb" title="Accessibility statement" titleLang="en" />;
}
