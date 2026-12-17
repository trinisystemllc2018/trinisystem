import type { HelpPage } from "./types";

const HP_DOCTOR = "https://support.hp.com/us-en/topic/printscandoctor";

export const PRINTER_HELP: HelpPage[] = [
  /* ───────────────────────── 1. HP offline — how to fix ───────────────────────── */
  {
    slug: "hp-printer-offline-how-to-fix",
    cluster: "printer",
    targetQueries: [
      "printer offline hp how to fix",
      "hp printer offline how to fix",
      "how to fix hp printer offline",
      "how to fix printer offline hp",
      "printer offline hp how to fix",
    ],
    metaTitle: "HP Printer Offline? How to Fix It in 10 Minutes (2026)",
    metaDescription:
      "HP printer showing offline? Use our free diagnostic tool and the 7-step fix: Use Printer Offline, spooler, SNMP, static IP and HP Print and Scan Doctor.",
    h1: "HP Printer Offline: How to Fix It",
    tldr:
      "An HP printer shows “offline” when Windows can’t get a status reply from it — usually because the printer’s IP address changed, “Use Printer Offline” got switched on, the spooler stalled, or SNMP status polling is failing. Restart both devices, untick “Use Printer Offline”, restart the spooler, then give the printer a fixed IP.",
    intro:
      "Offline almost never means the printer is broken. It means Windows asked the printer “are you there?” and didn’t hear back in time. The fixes below are ordered from fastest to most permanent. Use the diagnostic tool first — answer three questions and it builds the exact fix list for your setup, including copy-paste commands.",
    quickFacts: [
      { label: "Typical fix time", value: "5–15 min" },
      { label: "Works on", value: "Windows 10 & 11" },
      { label: "Cost", value: "Free" },
      { label: "Most common cause", value: "Changed IP address" },
    ],
    tool: {
      id: "printer-offline-doctor",
      heading: "HP Offline Doctor — get your personal fix list",
      blurb: "Answer 3 quick questions. We’ll rank the fixes for your exact setup and generate the commands.",
    },
    stepsHeading: "The 7-step fix for an offline HP printer",
    steps: [
      {
        title: "Power-cycle the printer, the router and the PC — in that order",
        detail:
          "Turn the printer off and unplug it for 30 seconds. Restart your router. Then restart the computer. Plug the printer back in and wait until the Wi-Fi light is solid before testing. This clears stale network entries and fixes a surprising share of cases.",
      },
      {
        title: "Untick “Use Printer Offline”",
        detail:
          "Windows 11: Settings → Bluetooth & devices → Printers & scanners → your HP → Open print queue → Printer menu → make sure “Use Printer Offline” has no tick. Windows 10: Settings → Devices → Printers & scanners → your HP → Open queue → Printer menu.",
        tip: "If you don’t see the option, the printer is already online — skip to step 3.",
      },
      {
        title: "Clear the queue and restart the Print Spooler",
        detail:
          "A stuck job can make Windows mark the printer offline. Open Command Prompt as administrator and run the commands below, then reprint.",
        code: "net stop spooler\ndel /Q /F /S \"%systemroot%\\System32\\spool\\PRINTERS\\*.*\"\nnet start spooler",
      },
      {
        title: "Confirm the printer is reachable on the network",
        detail:
          "Print a Network Configuration page from the printer’s control panel and note the IP address. In Command Prompt run ping with that address. Replies mean the network is fine and the problem is in Windows; “Request timed out” means the printer isn’t on your Wi-Fi.",
        code: "ping 192.168.1.50",
      },
      {
        title: "Turn off SNMP status polling for the printer port",
        detail:
          "Printer Properties → Ports tab → select the port in use → Configure Port → untick “SNMP Status Enabled” → OK. Some routers block SNMP, which makes Windows report a working printer as offline even though pinging it works.",
        tip: "This is the fix for “I can ping it and print from my phone, but Windows says offline”.",
      },
      {
        title: "Run HP Print and Scan Doctor (or HP Smart → Diagnose & Fix)",
        detail:
          "HP’s own free Windows tool tests the connection, repairs the port and can set the correct IP. Run it, choose your printer and let it work through the checks.",
      },
      {
        title: "Make the fix permanent with a fixed IP",
        detail:
          "If it keeps coming back, the printer’s IP address is changing. Reserve the IP in your router (DHCP reservation) or set it manually in the printer’s Embedded Web Server, then re-add the printer on a Standard TCP/IP port that uses that address. Our command generator above writes the PowerShell for you.",
      },
    ],
    sections: [
      {
        heading: "Why HP printers show offline in the first place",
        body: [
          "Windows polls the printer every few seconds. If a poll fails — Wi-Fi sleep, a router that gave the printer a new address, a WSD port pointing at the old address, or SNMP blocked — the status flips to offline and stays there until something resets it.",
        ],
        bullets: [
          "The printer got a new IP after a router restart or power cut",
          "The printer joined the 5 GHz band or a guest network while your PC is on another network",
          "Windows is using a WSD port that no longer matches the printer",
          "A VPN or “AP isolation” setting is blocking the PC from seeing devices",
          "A queued job is stuck and the spooler has stalled",
        ],
      },
      {
        heading: "USB-connected HP printer showing offline",
        body: [
          "Try a different USB port directly on the PC (not a hub) and a different cable. In Device Manager, remove the printer under “Print queues”, unplug USB, plug it back in and let Windows reinstall it. If it still fails, reinstall the full driver package from HP.",
        ],
      },
    ],
    troubleshooting: [
      { problem: "Printer prints from my phone but Windows says offline", fix: "Windows is pointing at a stale port. Untick SNMP Status Enabled (step 5) and re-add the printer on a Standard TCP/IP port with the printer’s current IP." },
      { problem: "It works until the computer sleeps, then goes offline", fix: "Set a fixed IP for the printer and, in Printer Properties → Ports, disable SNMP status. Also check the printer’s own sleep/power-save setting." },
      { problem: "HP Print and Scan Doctor says everything is fine but I still can’t print", fix: "Delete the printer in Windows and add it again from Printers & scanners → Add device. Use ‘The printer that I want isn’t listed’ → TCP/IP address if automatic add fails." },
      { problem: "Printer won’t join Wi-Fi at all", fix: "Run the printer’s Wireless Setup Wizard from its display. Many models only use 2.4 GHz — check that your router’s 2.4 GHz band is on." },
    ],
    faqs: [
      { q: "How do I fix an HP printer that is offline?", a: "Restart the printer, router and PC; untick Use Printer Offline in the print queue; restart the Print Spooler; and run HP Print and Scan Doctor. If it returns, give the printer a fixed IP address." },
      { q: "Why does my HP printer keep going offline?", a: "Usually the printer’s IP address keeps changing or the printer sleeps and drops Wi-Fi. A DHCP reservation or manual IP, plus disabling SNMP status on the Windows port, normally stops it." },
      { q: "What does ‘HP printer offline’ actually mean?", a: "It means Windows or the HP app couldn’t get a status response from the printer. The printer can be powered on and still be reported offline." },
      { q: "Is HP Print and Scan Doctor free?", a: "Yes. It’s a free HP utility for Windows. Download it from HP’s official support page only." },
      { q: "Do I need a technician for an offline printer?", a: "Rarely. If you’ve done every step and the printer still can’t be reached, a remote session can check your router and port settings together." },
    ],
    related: ["how-to-get-hp-printer-back-online", "keep-hp-printer-from-going-offline", "hp-envy-printer-offline-how-to-fix", "how-to-fix-a-printer-that-is-offline"],
    officialLink: { label: "HP Print and Scan Doctor (official)", href: HP_DOCTOR },
    disclosure: "hp",
  },

  /* ───────────────────────── 2. Get HP printer back online (Win 10) ───────────────────────── */
  {
    slug: "how-to-get-hp-printer-back-online",
    cluster: "printer",
    targetQueries: [
      "how to get hp printer online again",
      "how to get hp printer back online",
      "how to put hp printer online in windows 10",
    ],
    metaTitle: "How to Get Your HP Printer Back Online (Windows 10/11)",
    metaDescription:
      "Put your HP printer online again in Windows 10 or 11: switch off Use Printer Offline, reset the spooler and re-add the port. Step-by-step with commands.",
    h1: "How to Get an HP Printer Back Online (Windows 10 & 11)",
    tldr:
      "To put an HP printer back online in Windows 10 or 11, open the print queue, click Printer, and untick “Use Printer Offline”. If that option is missing or the status returns, restart the Print Spooler service, then remove and re-add the printer on a TCP/IP port using the printer’s current IP address.",
    intro:
      "‘Back online’ means two different things: the Windows setting called Use Printer Offline, and the real network link between the PC and the printer. This page handles both in the order that works fastest. The checklist saves your progress as you tick steps.",
    quickFacts: [
      { label: "Windows 10 path", value: "Control Panel or Settings → Devices" },
      { label: "Windows 11 path", value: "Settings → Bluetooth & devices" },
      { label: "Time", value: "≈ 10 min" },
      { label: "Admin needed", value: "For spooler steps" },
    ],
    tool: {
      id: "printer-offline-doctor",
      heading: "Online-again command builder",
      blurb: "Enter your printer’s name and IP and we generate the exact PowerShell to rebuild the port and set it as the default.",
      props: { mode: "builder" },
    },
    stepsHeading: "Put your HP printer online — step by step",
    steps: [
      { title: "Check the basics: power, Wi-Fi light, same network", detail: "The printer’s Wi-Fi light should be solid. Your PC must be on the same Wi-Fi network (not a guest network or a different band that isolates devices)." },
      { title: "Windows 10: switch the printer back online", detail: "Start → Settings → Devices → Printers & scanners → select the HP → Open queue → Printer menu → untick “Use Printer Offline”. Or open Control Panel → Devices and Printers, right-click the HP and choose See what’s printing." },
      { title: "Windows 11: switch the printer back online", detail: "Start → Settings → Bluetooth & devices → Printers & scanners → select the HP → Open print queue → Printer menu → untick “Use Printer Offline”." },
      { title: "Set the HP as your default printer", detail: "In Printers & scanners turn off “Let Windows manage my default printer”, then select the HP and choose Set as default. A different default printer is a common reason jobs sit in a queue." },
      { title: "Restart the Print Spooler", detail: "Run this in an administrator Command Prompt to reset the service that sends jobs.", code: "net stop spooler\nnet start spooler" },
      { title: "Get the printer’s current IP and test it", detail: "Print a Network Configuration page from the printer. In Command Prompt run ping with that IP. If you get replies, the printer is on the network and only Windows needs fixing.", code: "ping 192.168.1.50" },
      { title: "Remove and re-add the printer on a TCP/IP port", detail: "Remove the printer from Printers & scanners, then Add device → The printer that I want isn’t listed → Add a printer using an IP address or hostname → enter the IP. Choose the HP driver when asked." },
    ],
    sections: [
      {
        heading: "Windows 10 vs Windows 11: where the settings live",
        body: [
          "The labels moved, not the logic. In both versions the switch is Printer → Use Printer Offline inside the print queue window. The ports tab still sits in Printer Properties, which you reach from Printers & scanners → Printer properties.",
        ],
      },
      {
        heading: "If “Use Printer Offline” is ticked again after you clear it",
        body: [
          "Windows flips it back when it can’t reach the printer. That points to a wrong port or a changing IP — not the checkbox itself. Re-adding the printer on a fixed IP is the lasting cure; see our guide on keeping an HP printer from going offline.",
        ],
      },
    ],
    troubleshooting: [
      { problem: "The ‘Use Printer Offline’ option is greyed out or missing", fix: "Restart the spooler, close the print queue window, reopen it as administrator, and check the Ports tab for a stale WSD port." },
      { problem: "HP Smart app shows offline but Windows prints", fix: "In HP Smart remove the printer and add it again; make sure the phone/PC is on the same band as the printer." },
      { problem: "Printer is online but jobs stay ‘Printing’", fix: "Cancel all documents in the queue, restart the spooler and reprint a single page." },
    ],
    faqs: [
      { q: "How do I put my HP printer online in Windows 10?", a: "Open Settings → Devices → Printers & scanners, select your HP, open the queue, click Printer and untick Use Printer Offline." },
      { q: "How do I get my HP printer online again after changing Wi-Fi?", a: "Run the printer’s Wireless Setup Wizard to join the new network, then re-add it in Windows using its new IP address." },
      { q: "How do I get my HP printer back online on Windows 11?", a: "Settings → Bluetooth & devices → Printers & scanners → your HP → Open print queue → Printer → untick Use Printer Offline." },
      { q: "Why is my HP printer offline even though it is on?", a: "Windows can’t reach it at the address it has saved. Check the printer’s current IP and update the Windows port." },
    ],
    related: ["hp-printer-offline-how-to-fix", "keep-hp-printer-from-going-offline", "how-to-fix-a-printer-that-is-offline"],
    officialLink: { label: "HP Print and Scan Doctor (official)", href: HP_DOCTOR },
    disclosure: "hp",
  },

  /* ───────────────────────── 3. Keep HP printer from going offline ───────────────────────── */
  {
    slug: "keep-hp-printer-from-going-offline",
    cluster: "printer",
    targetQueries: ["how to keep hp printer from going offline"],
    metaTitle: "How to Keep Your HP Printer From Going Offline",
    metaDescription:
      "Stop your HP printer going offline for good: reserve a fixed IP, disable SNMP polling, fix sleep and Wi-Fi band issues. Includes a PowerShell command builder.",
    h1: "How to Keep an HP Printer From Going Offline",
    tldr:
      "To stop an HP printer going offline, give it a permanent IP address (a router DHCP reservation is best), connect it to the 2.4 GHz band your PC can see, turn off SNMP status on its Windows port, and keep its firmware updated. A fixed address removes the main cause: the printer changing address.",
    intro:
      "Fixing offline once is easy. Preventing it is about removing the three triggers: a moving IP address, a flaky Wi-Fi link while the printer sleeps, and Windows polling the printer in a way your router blocks. Do these four things once and most homes never see the problem again.",
    quickFacts: [
      { label: "Best fix", value: "DHCP reservation" },
      { label: "Second fix", value: "Disable SNMP status" },
      { label: "One-time setup", value: "≈ 15 min" },
      { label: "Cost", value: "Free" },
    ],
    tool: {
      id: "printer-offline-doctor",
      heading: "Fixed-IP port builder",
      blurb: "Type the printer’s IP and name — copy the generated PowerShell to create a stable port.",
      props: { mode: "builder" },
    },
    stepsHeading: "Make your HP printer stay online",
    steps: [
      { title: "Find the printer’s current IP", detail: "On the printer’s control panel open Wireless/Network settings and print a Network Configuration page. Write down the IP address and the MAC (hardware) address." },
      { title: "Reserve that IP in your router (best method)", detail: "Log in to your router’s admin page, find DHCP / LAN settings → Address reservation, and bind the printer’s MAC address to its current IP. The router will always hand the printer the same address, and the printer itself needs no change.", tip: "Router menus vary. Look for ‘DHCP reservation’, ‘static lease’ or ‘address binding’." },
      { title: "Or set a manual IP on the printer", detail: "Type the printer’s IP into a browser to open its Embedded Web Server → Network → IPv4 configuration → Manual IP. Choose an address outside your router’s DHCP range to avoid conflicts." },
      { title: "Point Windows at that fixed IP", detail: "Create a Standard TCP/IP port with the fixed address and assign the HP to it.", code: "Add-PrinterPort -Name \"IP_192.168.1.50\" -PrinterHostAddress \"192.168.1.50\"\nSet-Printer -Name \"HP ENVY 6055e series\" -PortName \"IP_192.168.1.50\"" },
      { title: "Turn off SNMP status on the port", detail: "Printer Properties → Ports → Configure Port → untick SNMP Status Enabled. This stops false offline readings when a router drops SNMP traffic." },
      { title: "Check the Wi-Fi band and printer sleep", detail: "Use the 2.4 GHz network if your model is 2.4 GHz only. In the printer’s settings lengthen or disable power-save/sleep so it doesn’t drop Wi-Fi while idle." },
      { title: "Update the printer firmware", detail: "Use HP Smart or the printer’s EWS to install the latest firmware; HP regularly ships Wi-Fi stability fixes." },
    ],
    sections: [
      {
        heading: "DHCP reservation vs manual IP — which should you pick?",
        body: [
          "A reservation keeps all network settings managed by the router, so there is no risk of an address clash and nothing to retype if you change routers. A manual IP works when you can’t log in to the router, but you must choose an address outside the DHCP pool.",
        ],
      },
      {
        heading: "Why a WSD port causes repeat offline problems",
        body: [
          "Windows often adds printers using a WSD port, which tracks the printer by a name rather than a fixed address. After an IP change the link can break silently. A Standard TCP/IP port tied to a reserved address does not.",
        ],
      },
    ],
    troubleshooting: [
      { problem: "I can’t log in to my router", fix: "Use the manual IP method on the printer, or ask your internet provider for the router’s admin login. Don’t reset the router if you’re unsure." },
      { problem: "It stays online for a few days then drops again", fix: "Check for an IP clash: another device may have taken the same manual address. Reserve it in the router instead." },
      { problem: "Printer works on 2.4 GHz but the PC is on 5 GHz", fix: "Most home routers bridge both bands, but some ‘band steering’ or guest modes isolate them. Put both on the same SSID or turn off isolation." },
    ],
    faqs: [
      { q: "How do I keep my HP printer from going offline?", a: "Give it a fixed IP (DHCP reservation), assign that IP to a Standard TCP/IP port in Windows, disable SNMP status on the port and keep firmware updated." },
      { q: "Does disabling SNMP stop the offline error?", a: "It often does when the printer pings fine but Windows still says offline, because the status request is what’s failing." },
      { q: "Is a static IP safe for a home printer?", a: "Yes. It’s a normal setup. A router reservation is the safest version." },
      { q: "Will turning the printer off every night cause offline problems?", a: "Not if the IP is reserved. The printer gets the same address every time it reconnects." },
    ],
    related: ["hp-printer-offline-how-to-fix", "how-to-get-hp-printer-back-online", "hp-envy-printer-offline-how-to-fix"],
    disclosure: "hp",
  },

  /* ───────────────────────── 4. Printer offline — any brand ───────────────────────── */
  {
    slug: "how-to-fix-a-printer-that-is-offline",
    cluster: "printer",
    targetQueries: ["how to fix a printer that is offline"],
    metaTitle: "How to Fix a Printer That Is Offline (Any Brand)",
    metaDescription:
      "Printer offline? Works for HP, Canon, Epson and Brother. A 6-step universal fix plus a free diagnostic tool and brand-specific tips. Windows and Mac.",
    h1: "How to Fix a Printer That Is Offline",
    tldr:
      "Fix an offline printer by confirming it’s on and connected to the same network, restarting printer, router and computer, turning off Use Printer Offline, clearing the print queue, and re-adding the printer using its current IP address. The steps are the same for HP, Canon, Epson and Brother.",
    intro:
      "Every brand reports ‘offline’ for the same underlying reason: the computer can’t talk to the printer right now. This universal sequence fixes the large majority of cases, and the brand notes below cover the small differences.",
    quickFacts: [
      { label: "Brands", value: "HP · Canon · Epson · Brother" },
      { label: "Systems", value: "Windows & Mac" },
      { label: "Time", value: "5–15 min" },
      { label: "Cost", value: "Free" },
    ],
    tool: {
      id: "printer-offline-doctor",
      heading: "Printer Offline Doctor",
      blurb: "Pick your system and symptom to see a ranked fix list for your setup.",
    },
    stepsHeading: "The universal offline-printer fix",
    steps: [
      { title: "Check power, paper, ink and error lights", detail: "A paper jam or ‘ink system error’ can also make a printer appear offline. Clear any error on the printer’s own screen first." },
      { title: "Confirm it is on the same network", detail: "Look at the printer’s Wi-Fi light or network status. Your computer must be on the same Wi-Fi network. Turn off VPNs while testing." },
      { title: "Restart printer, router, then computer", detail: "Power-cycle each for at least 30 seconds. This refreshes the network addresses all three are using." },
      { title: "Windows: untick Use Printer Offline", detail: "Open the print queue for the printer → Printer menu → make sure Use Printer Offline has no tick." },
      { title: "Mac: remove and re-add the printer", detail: "System Settings → Printers & Scanners → select the printer → minus (−) to remove → plus (+) to add it again, choosing the AirPrint or brand driver." },
      { title: "Clear the queue and restart the spooler (Windows)", detail: "Run the commands in an administrator Command Prompt.", code: "net stop spooler\nnet start spooler" },
      { title: "Re-add using the printer’s IP address", detail: "Print the printer’s network page, then add it by IP address. A fixed address prevents repeat offline errors." },
    ],
    sections: [
      {
        heading: "Brand-specific notes",
        body: [],
        bullets: [
          "HP — try HP Print and Scan Doctor or HP Smart ‘Diagnose & Fix’.",
          "Canon — run the Wi-Fi connection setup from the printer’s menu, and check Canon IJ Network Tool (Windows) port settings.",
          "Epson — use Epson Printer Connection Checker (Windows) and make sure Epson Event Manager isn’t blocked by security software.",
          "Brother — run the Brother Network Connection Repair Tool; a ‘driver unavailable’ message is a driver problem, not a network one.",
        ],
      },
    ],
    troubleshooting: [
      { problem: "Offline only when printing from one app", fix: "That app may be using another printer by default. Choose the correct printer in the Print dialog." },
      { problem: "Offline after a Windows update", fix: "Remove and re-add the printer and install the latest driver from the manufacturer’s site." },
      { problem: "USB printer offline", fix: "Swap the USB cable and port, avoid hubs, then remove and re-add the printer." },
    ],
    faqs: [
      { q: "How do I fix a printer that is offline?", a: "Restart printer, router and computer, untick Use Printer Offline, clear the queue and re-add the printer using its IP address." },
      { q: "Why does my printer say offline when it’s connected?", a: "The computer is trying an old address or a blocked status check. Update the port to the printer’s current IP." },
      { q: "Does the offline fix differ on Mac?", a: "Mac has no Use Printer Offline switch. Remove and add the printer again, preferably using AirPrint." },
      { q: "Can a bad router cause printers to go offline?", a: "Yes, particularly address changes and band isolation. A DHCP reservation for the printer is the lasting fix." },
    ],
    related: ["hp-printer-offline-how-to-fix", "brother-printer-driver-error-fix", "keep-hp-printer-from-going-offline"],
    disclosure: "general",
  },

  /* ───────────────────────── 5. HP Envy offline ───────────────────────── */
  {
    slug: "hp-envy-printer-offline-how-to-fix",
    cluster: "printer",
    targetQueries: ["hp envy printer offline how to fix"],
    metaTitle: "HP ENVY Printer Offline: How to Fix It Fast",
    metaDescription:
      "HP ENVY printer offline? Fix it with HP Smart, 2.4 GHz Wi-Fi, a fixed IP and the Print and Scan Doctor. Works for ENVY 6000, 6400, Pro and Photo models.",
    h1: "HP ENVY Printer Offline: How to Fix It",
    tldr:
      "If your HP ENVY shows offline, open HP Smart and run Diagnose & Fix, confirm the printer is on the same Wi-Fi network (many ENVY models are 2.4 GHz only), restart the printer and router, untick Use Printer Offline in Windows and reserve a fixed IP so it doesn’t return.",
    intro:
      "ENVY printers lean on the HP Smart app and Wi-Fi more than older models, so ‘offline’ often comes from the app, the Wi-Fi band or the address — not from Windows alone. Work through the steps below and check your model’s band support in its specifications.",
    quickFacts: [
      { label: "Models", value: "ENVY 6000, 6400, Pro, Photo" },
      { label: "Key app", value: "HP Smart" },
      { label: "Common cause", value: "Wi-Fi band / changed IP" },
      { label: "Time", value: "≈ 10 min" },
    ],
    tool: {
      id: "printer-offline-doctor",
      heading: "ENVY Offline Doctor",
      blurb: "Choose your setup to get the ranked fix list.",
    },
    stepsHeading: "Fix an offline HP ENVY",
    steps: [
      { title: "Restart the ENVY and your router", detail: "Turn the ENVY off with the power button, unplug for 30 seconds, restart the router, then power the ENVY back on." },
      { title: "Check the Wi-Fi light and the band", detail: "Make sure the ENVY’s Wi-Fi light is solid. Many ENVY printers connect on 2.4 GHz only — check your model’s spec sheet and make sure the router’s 2.4 GHz network is on and has a normal name without special characters." },
      { title: "Use HP Smart → Diagnose & Fix", detail: "In HP Smart select the printer, open Printer Settings or the wrench icon and run Diagnose & Fix. It reconnects the printer’s network details to the app." },
      { title: "Windows: untick Use Printer Offline", detail: "Settings → Bluetooth & devices → Printers & scanners → your ENVY → Open print queue → Printer → untick Use Printer Offline." },
      { title: "Run HP Print and Scan Doctor", detail: "Run HPPSdr.exe, choose the ENVY and let it repair the port and software settings." },
      { title: "Reserve a fixed IP and re-add the port", detail: "Print the network page, reserve the IP in your router and use a Standard TCP/IP port with that address.", code: "Get-Printer | Select Name, PortName, PrinterStatus" },
    ],
    sections: [
      {
        heading: "HP ENVY offline in HP Smart but printing works",
        body: [
          "This points to the app holding an old address. Remove the printer from HP Smart, restart the app and add it again so it reads the printer’s present network details.",
        ],
      },
      {
        heading: "ENVY won’t reconnect after changing your router or Wi-Fi password",
        body: [
          "The ENVY keeps the old network details. On its control panel open Wireless settings → Wireless Setup Wizard, choose the new network and enter the password, then re-add the printer in Windows.",
        ],
      },
    ],
    troubleshooting: [
      { problem: "ENVY drops offline every morning", fix: "Check the printer’s power-save/sleep timing and reserve a fixed IP in the router." },
      { problem: "HP Smart can’t find the ENVY", fix: "Put your phone/PC on the same Wi-Fi band as the printer, disable VPN and try Wi-Fi Direct to confirm the printer itself is healthy." },
      { problem: "ENVY prints test page but not documents", fix: "The default printer may be set to another device; set the ENVY as default and clear the queue." },
    ],
    faqs: [
      { q: "How do I fix my HP ENVY printer offline?", a: "Restart printer and router, run HP Smart Diagnose & Fix, untick Use Printer Offline, run HP Print and Scan Doctor and reserve a fixed IP." },
      { q: "Does the HP ENVY work on 5 GHz Wi-Fi?", a: "It depends on the model. Many ENVY printers are 2.4 GHz only. Check your model’s specifications on HP’s site." },
      { q: "Why is my HP ENVY offline after a power cut?", a: "It likely got a new IP address from the router. Update the port or reserve the IP." },
    ],
    related: ["hp-printer-offline-how-to-fix", "keep-hp-printer-from-going-offline", "how-to-get-hp-printer-back-online"],
    officialLink: { label: "HP Print and Scan Doctor (official)", href: HP_DOCTOR },
    disclosure: "hp",
  },

  /* ───────────────────────── 6. Brother driver error ───────────────────────── */
  {
    slug: "brother-printer-driver-error-fix",
    cluster: "printer",
    targetQueries: ["how to fix driver error on brother printer"],
    metaTitle: "Brother Printer Driver Error: How to Fix It (Windows)",
    metaDescription:
      "Fix “driver is unavailable” and other Brother printer driver errors on Windows 10/11: remove old drivers, reinstall the right one, reset the spooler.",
    h1: "How to Fix a Driver Error on a Brother Printer",
    tldr:
      "To fix a Brother printer driver error, unplug the printer, delete the printer and its old driver in Windows (printui /s /t2), restart the Print Spooler, then download the full driver package for your exact model from Brother’s support site and reinstall it. Reconnect the printer only when the installer asks.",
    intro:
      "‘Driver is unavailable’, ‘driver error’ and ‘the specified driver is not installed’ all mean Windows has a damaged or mismatched driver. Reinstalling from scratch beats patching. The checklist below tracks your progress as you go.",
    quickFacts: [
      { label: "Errors covered", value: "Driver unavailable / not installed" },
      { label: "System", value: "Windows 10 & 11" },
      { label: "Time", value: "≈ 15 min" },
      { label: "Admin needed", value: "Yes" },
    ],
    stepsHeading: "Clean reinstall of a Brother driver",
    steps: [
      { title: "Note your exact model", detail: "Read it from the front or back of the printer, e.g. MFC-L2710DW. Using the wrong model’s driver is the top cause of repeat errors." },
      { title: "Unplug the printer’s USB cable (or switch it off)", detail: "A connected printer can make Windows reinstall the broken driver automatically while you’re removing it." },
      { title: "Remove the printer", detail: "Settings → Bluetooth & devices (or Devices) → Printers & scanners → select the Brother → Remove." },
      { title: "Delete the old driver", detail: "Open the Print Server Properties Drivers tab, choose the Brother driver, click Remove and pick ‘Remove driver and driver package’.", code: "printui /s /t2" },
      { title: "Reset the Print Spooler", detail: "Administrator Command Prompt:", code: "net stop spooler\nnet start spooler" },
      { title: "Install the full driver package from Brother", detail: "On support.brother.com search for your model → Downloads → choose your Windows version → download the Full Driver & Software Package. Run it, choose your connection type and plug the printer in only when prompted." },
      { title: "Print a test page", detail: "Printer Properties → General → Print Test Page. If it prints, the error is fixed." },
    ],
    sections: [
      {
        heading: "Driver error after a Windows update",
        body: [
          "Updates can replace Brother’s driver with a generic one. A clean reinstall from Brother’s own package restores the full driver. If Windows installs the generic driver again, pause updates for a few days while you finish installing.",
        ],
      },
      {
        heading: "Network (Wi-Fi) Brother printer shows driver error",
        body: [
          "Make sure the printer’s IP hasn’t changed (print the Network Configuration report), then run Brother’s Network Connection Repair Tool if it is offered for your model.",
        ],
      },
    ],
    troubleshooting: [
      { problem: "Remove driver fails ‘driver in use’", fix: "Stop the Print Spooler, delete files in the spool PRINTERS folder, start it again and retry." },
      { problem: "Installer says an older version is installed", fix: "Remove the old Brother software in Settings → Apps → Installed apps, restart and rerun the installer." },
      { problem: "Printer is detected but prints blank pages", fix: "Select the correct model-specific driver (not a ‘Brother Laser Type1 Class Driver’) in Printer Properties → Advanced." },
    ],
    faqs: [
      { q: "How do I fix a driver error on a Brother printer?", a: "Remove the printer and its driver, restart the spooler and install the full driver package for your model from Brother’s support site." },
      { q: "What does ‘Brother driver is unavailable’ mean?", a: "Windows can’t use the installed driver — it’s missing, corrupted or the wrong model. Reinstall the correct one." },
      { q: "Should I use the Windows-provided driver?", a: "The Windows one prints basic jobs but may lack scanning and features. Brother’s full package is more reliable." },
    ],
    related: ["how-to-fix-a-printer-that-is-offline", "hp-printer-offline-how-to-fix"],
    officialLink: { label: "Brother Support (official)", href: "https://support.brother.com" },
    disclosure: "brother",
  },
];
