import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("printer-maintenance");

export default function Page() {
  return <ConvPageView slug="printer-maintenance" />;
}
