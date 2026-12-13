import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("samsung-printer-repair");

export default function Page() {
  return <ConvPageView slug="samsung-printer-repair" />;
}
