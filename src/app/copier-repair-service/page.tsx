import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("copier-repair-service");

export default function Page() {
  return <ConvPageView slug="copier-repair-service" />;
}
