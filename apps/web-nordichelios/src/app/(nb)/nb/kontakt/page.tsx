import { ContactPage, contactMetadata } from "@/components/pages/contact-page";

export const metadata = contactMetadata("nb");

export default function Page() {
  return <ContactPage locale="nb" />;
}
