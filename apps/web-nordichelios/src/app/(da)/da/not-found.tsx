import { ErrorPage, errorMetadata } from "@/components/pages/error-page";

export const metadata = errorMetadata("404", "da");

export default function NotFound() {
  return <ErrorPage kind="404" locale="da" />;
}
