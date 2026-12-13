import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("printer-offline-fix");

export default function Page() {
  return <ConvPageView slug="printer-offline-fix" />;
}
