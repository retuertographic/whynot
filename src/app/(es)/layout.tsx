import { RootDocument, buildMetadata } from "@/components/sites/whynot/RootDocument";

export { viewport } from "@/components/sites/whynot/RootDocument";
export const metadata = buildMetadata("es");

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
