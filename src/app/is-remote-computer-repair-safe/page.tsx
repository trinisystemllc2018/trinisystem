import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("is-remote-computer-repair-safe");

export default function Page() {
  return <ConvPageView slug="is-remote-computer-repair-safe" />;
}
