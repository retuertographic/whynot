import { RootDocument, buildMetadata } from "@/components/sites/whynot/RootDocument";

export { viewport } from "@/components/sites/whynot/RootDocument";
export const metadata = buildMetadata("en");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
