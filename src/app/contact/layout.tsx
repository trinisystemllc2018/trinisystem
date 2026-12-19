import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us: Printer & PC Support",
  description: "Chat, call or email Trini System LLC for remote printer, PC and GPS support across the USA.",
  alternates: { canonical: "https://trinisystem.vercel.app/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
