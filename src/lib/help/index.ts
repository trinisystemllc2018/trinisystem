import { PRINTER_HELP } from "./printer-pages";
import { OTHER_HELP } from "./other-pages";
import { GARMIN_GPS_HELP } from "./garmin-gps-pages";
import type { HelpPage, ToolId } from "./types";

export * from "./types";

export const HELP_PAGES: Record<string, HelpPage> = Object.fromEntries(
  [...PRINTER_HELP, ...OTHER_HELP, ...GARMIN_GPS_HELP].map((p) => [p.slug, p])
);
export const ALL_HELP_SLUGS = Object.keys(HELP_PAGES);

/** Standalone, rankable tool pages at /tools/[slug] */
export const TOOL_PAGES: Record<string, { tool: ToolId; title: string; h1: string; description: string; intro: string; keywords: string[]; related: string[] }> = {
  "gps-map-update-planner": {
    tool: "gps-map-update-planner",
    title: "GPS Map Update Planner (Garmin Express & TomTom)",
    h1: "GPS Map Update Planner",
    description: "Free planner for Garmin and TomTom map updates: estimate download time, space needed and when to start before your trip.",
    intro: "Like a pre-flight check for your GPS: enter map size, internet speed and free space to see how long the update takes and whether it fits.",
    keywords: ["garmin express", "gps map update", "garmin map updates", "tomtom map update"],
    related: ["how-to-update-garmin-gps", "garmin-map-updates-free-download-2026", "how-to-use-garmin-express"],
  },
  "printer-offline-doctor": {
    tool: "printer-offline-doctor",
    title: "Printer Offline Doctor — Free Fix Tool",
    h1: "Printer Offline Doctor",
    description: "Free tool: pick your system and symptom and get a ranked fix list plus PowerShell commands to bring an offline printer back.",
    intro: "Answer three questions and get the exact steps and commands for your setup.",
    keywords: ["printer offline", "hp printer offline how to fix"],
    related: ["hp-printer-offline-how-to-fix", "how-to-get-hp-printer-back-online", "keep-hp-printer-from-going-offline"],
  },
  "windows-11-speed-doctor": {
    tool: "windows-11-speed-doctor",
    title: "Windows 11 Speed Doctor — Free Slow PC Diagnostic",
    h1: "Windows 11 Speed Doctor",
    description: "Free slow-PC diagnostic: answer 6 questions and get a prioritised plan to speed up Windows 11.",
    intro: "Find out what is most likely slowing your PC and what to do first.",
    keywords: ["windows 11 slow", "speed up windows 11"],
    related: ["windows-11-very-slow-how-to-fix"],
  },
  "windows-11-install-checker": {
    tool: "windows-11-install-checker",
    title: "Windows 11 Install-Readiness Checker (Free)",
    h1: "Windows 11 Install-Readiness Checker",
    description: "Check USB size, free space, RAM, TPM and UEFI before you download Windows 11.",
    intro: "See in seconds what could block your Windows 11 download or install.",
    keywords: ["windows 11 requirements", "windows 11 download size"],
    related: ["windows-11-download-less-than-8gb"],
  },
  "garmin-express-readiness": {
    tool: "garmin-express-readiness",
    title: "Garmin Express Readiness Check (Windows & Mac)",
    h1: "Garmin Express Readiness Check",
    description: "Check your computer before downloading Garmin Express: OS, cable, admin rights, space and account.",
    intro: "Avoid the most common install failures with a 30-second check.",
    keywords: ["garmin express download", "garmin express windows 11"],
    related: ["garmin-express-download-windows-10-11", "how-to-download-and-install-garmin-express"],
  },
  "email-photo-resizer": {
    tool: "email-photo-resizer",
    title: "Free Email Photo Resizer — Shrink Images for Gmail",
    h1: "Email Photo Resizer",
    description: "Resize and compress photos for email in your browser. Nothing is uploaded. Stay under Gmail’s 25 MB limit.",
    intro: "Shrink photos before you send them. Private, free and instant.",
    keywords: ["resize photo for email", "gmail attachment too large"],
    related: ["how-to-add-photo-in-gmail", "how-to-put-a-picture-in-email-body"],
  },
};
export const ALL_TOOL_SLUGS = Object.keys(TOOL_PAGES);
