import { ContactPage, contactMetadata } from "@/components/pages/contact-page";

export const metadata = contactMetadata("da");

export default function Page() {
  return <ContactPage locale="da" />;
}
