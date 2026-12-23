import { ContactPage, contactMetadata } from "@/components/pages/contact-page";

export const metadata = contactMetadata("sv");

export default function Page() {
  return <ContactPage locale="sv" />;
}
