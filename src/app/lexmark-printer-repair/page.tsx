import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("lexmark-printer-repair");

export default function Page() {
  return <ConvPageView slug="lexmark-printer-repair" />;
}
