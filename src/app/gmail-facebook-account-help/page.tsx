import type { Metadata } from "next";
import { ConvPageView, convMetadata } from "@/components/conv/ConvPageView";

export const metadata: Metadata = convMetadata("gmail-facebook-account-help");

export default function Page() {
  return <ConvPageView slug="gmail-facebook-account-help" />;
}
