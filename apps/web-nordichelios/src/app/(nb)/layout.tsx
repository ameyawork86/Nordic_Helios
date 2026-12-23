import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootDocument, noindexMetadata } from "@/components/root-document";
import "../globals.css";

export const metadata: Metadata = {
  ...noindexMetadata,
  title: "Nordic Helios (prototype)",
};

export default function NorwegianRootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="nb">{children}</RootDocument>;
}
