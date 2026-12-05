import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("dell-printer-repair");

export default function Page() {
  return <ConvPageView slug="dell-printer-repair" />;
}
