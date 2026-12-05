/**
 * CONVERSION PAGES — one page per high-impression Search Console cluster that had no
 * dedicated page. Each is honest about remote vs hardware repair (builds trust, converts).
 */
export type ConvPage = {
  slug: string;
  brand: string;
  targetQueries: string[];
  metaTitle: string; // <= 60
  metaDescription: string; // <= 155
  h1: string;
  sub: string;
  tldr: string;
  problems: { t: string; d: string }[];
  triage: { label: string; remote: boolean }[];
  remoteFix: string[];
  needsHardware: string[];
  insight?: { title: string; body: string };
  tool?: "maintenance";
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

const REL = {
  epson: { href: "/epson-printer-repair", label: "Epson Printer Repair" },
  hp: { href: "/hp-printer-repair", label: "HP Printer Repair" },
  canon: { href: "/canon-printer-repair", label: "Canon Printer Repair" },
  brother: { href: "/brother-printer-repair", label: "Brother Printer Repair" },
  near: { href: "/printer-repair-near-me", label: "Printer Repair Near Me" },
  offline: { href: "/help/how-to-fix-a-printer-that-is-offline", label: "Fix a Printer That Is Offline" },
  maint: { href: "/printer-maintenance", label: "Printer Maintenance" },
  copier: { href: "/copier-repair-service", label: "Copier Repair Service" },
};

export const CONV_PAGES: Record<string, ConvPage> = {
  "copier-repair-service": {
    slug: "copier-repair-service",
    brand: "Copier",
    targetQueries: ["canon copier repair", "copier repair service", "canon copier repair new york", "canon copier repair near me", "canon copier service", "hp copier repair", "copier repair queens"],
    metaTitle: "Copier Repair Service — Canon, HP, Ricoh | From $49",
    metaDescription: "Canon copier repair & copier service: scan-to-email, network, driver and error fixes done remotely. Honest diagnosis of hardware faults. No fix = no fee.",
    h1: "Copier Repair Service — Canon, HP, Ricoh, Konica Minolta & More",
    sub: "Scan-to-email not working? Copier offline? Error on the display? We fix the software, network and settings side remotely — and tell you straight if it needs a technician on site.",
    tldr: "Most “broken copier” calls are really network, driver, scan-to-email or settings problems — and those can be fixed remotely, usually in one session. Mechanical faults (fuser, drum, rollers, paper path) need a hands-on technician, and we’ll confirm which one you have before you pay.",
    problems: [
      { t: "Scan to email / folder stopped", d: "SMTP, SMB and address-book settings reset after a router, password or Microsoft 365 change." },
      { t: "Copier shows offline", d: "The copier’s IP changed or Windows is pointing at an old port. We rebuild the port and set a fixed address." },
      { t: "Print jobs stuck or blank", d: "Wrong or corrupt driver, spooler stall, or a PCL/PS driver mismatch." },
      { t: "Error codes on the panel", d: "We read the code, tell you whether it is settings, consumable or mechanical, and the next step." },
      { t: "New computer can’t find the copier", d: "Driver install, network discovery and permissions on Windows 10/11 and Mac." },
      { t: "Toner / drum “replace” messages", d: "We check whether it’s a genuine end-of-life, a reset or a bad cartridge chip." },
    ],
    triage: [
      { label: "Can’t print or scan from my computer", remote: true },
      { label: "Scan to email / scan to folder fails", remote: true },
      { label: "Copier shows offline or can’t be found", remote: true },
      { label: "An error code appears on the screen", remote: true },
      { label: "Paper jams repeatedly or smells hot / burnt", remote: false },
      { label: "Copies have lines, smears or dark bands", remote: false },
    ],
    remoteFix: ["Driver, spooler and port problems", "Scan-to-email and scan-to-folder (SMTP / SMB) setup", "Wi-Fi, Ethernet and fixed-IP setup", "Printing from new Windows or Mac computers", "Reading and explaining error codes", "Address book, user and permission settings"],
    needsHardware: ["Fuser, drum, transfer belt or roller wear", "Repeated paper jams from the paper path", "Lines, smears or bands on every copy", "Burning smells, grinding noises, broken parts"],
    insight: { title: "Why this page doesn’t promise “on-site repair”", body: "We are a remote tech-support service. For hardware faults on large copiers, an authorised dealer or field technician is the right call — we’ll confirm that quickly so you don’t pay for a service call that won’t help, and so you can describe the fault accurately to the dealer." },
    faqs: [
      { q: "Do you repair Canon copiers?", a: "We fix the software, driver, network and scan settings on Canon copiers and imageRUNNER / imageCLASS machines remotely. Hardware faults need an on-site technician, and we’ll tell you if that’s the case." },
      { q: "How much does copier repair service cost?", a: "Remote copier support starts from $49, and if we can’t fix it you don’t pay." },
      { q: "Can you fix scan to email on my copier?", a: "Usually yes. It’s one of the most common remote fixes — it’s a settings issue (SMTP server, port, authentication) rather than a hardware one." },
      { q: "Do you cover New York?", a: "We’re based in Queens, NY and serve every US state, remotely. Book online and we’ll connect while you’re at the machine." },
      { q: "Which copier brands do you support?", a: "Canon, HP, Ricoh, Konica Minolta, Kyocera, Toshiba, Xerox and Epson, for software and network issues." },
    ],
    related: [REL.canon, REL.hp, REL.epson, REL.offline],
  },

  "samsung-printer-repair": {
    slug: "samsung-printer-repair",
    brand: "Samsung",
    targetQueries: ["samsung printer repair", "samsung printer repair new york", "samsung printer repair near me"],
    metaTitle: "Samsung Printer Repair & Driver Help | From $49",
    metaDescription: "Samsung printer repair: drivers, Wi-Fi, scan and toner errors fixed remotely. Samsung printer support now runs through HP — we sort it out for you.",
    h1: "Samsung Printer Repair — Drivers, Wi-Fi, Scan & Toner Errors",
    sub: "Can’t find a driver? Printer won’t connect? Samsung’s printer support moved — we handle the hunt and the fix remotely.",
    tldr: "Samsung printers are still supported, but HP acquired Samsung’s printer business, so official drivers and firmware now live on HP’s support site — which is why many people can’t find them. We identify your exact model, install the right driver and fix the connection remotely. Hardware faults are diagnosed honestly.",
    problems: [
      { t: "“Where do I get a Samsung driver?”", d: "Samsung drivers and firmware are now served through HP support. We find the correct package for your model." },
      { t: "Samsung printer offline", d: "Changed IP, wrong port or a stalled spooler. We rebuild the connection and fix the address." },
      { t: "Wi-Fi setup fails", d: "WPS, WPA2 or 2.4 GHz mismatches. We get it joined and stable." },
      { t: "Scanner not working", d: "Samsung Easy Document Creator or Windows scan service issues, fixed remotely." },
      { t: "“Replace toner” on a new cartridge", d: "A reset or chip issue rather than empty toner; we check before you buy another." },
      { t: "Windows 11 won’t install it", d: "Older Samsung models need the right universal or model driver on Windows 10/11." },
    ],
    triage: [
      { label: "I can’t find or install the driver", remote: true },
      { label: "Printer shows offline or won’t connect to Wi-Fi", remote: true },
      { label: "Scan doesn’t work", remote: true },
      { label: "“Replace toner” on a new cartridge", remote: true },
      { label: "Prints with streaks, lines or faded pages", remote: false },
      { label: "Paper feeds crooked or jams inside", remote: false },
    ],
    remoteFix: ["Finding and installing the right driver", "Wi-Fi and network setup", "Scan and copy software problems", "Offline and queue errors", "Toner-message resets and checks", "Windows 10/11 and Mac compatibility"],
    needsHardware: ["Drum or imaging unit wear (streaks, lines)", "Fuser faults and paper-path jams", "Broken parts or loud grinding noises"],
    insight: { title: "Samsung printers now run through HP", body: "HP completed its acquisition of Samsung’s printing business in 2017. Samsung printer drivers, manuals and firmware are now handled on HP’s support site, which is why searching Samsung’s own site often leads nowhere. Knowing that saves most people an hour." },
    faqs: [
      { q: "Is Samsung printer support still available?", a: "Yes — through HP, which took over Samsung’s printer business. We can locate the driver and set it up for you." },
      { q: "How much does Samsung printer repair cost?", a: "Remote repair starts from $49, and no fix means no fee." },
      { q: "Can you fix a Samsung printer that won’t print?", a: "Yes, if it’s a driver, network, queue or settings problem. If it’s a hardware fault we’ll say so up front." },
      { q: "Do you do Samsung printer repair in New York?", a: "We’re based in Queens and help customers in all 50 states remotely." },
    ],
    related: [REL.hp, REL.offline, REL.canon, REL.near],
  },

  "dell-printer-repair": {
    slug: "dell-printer-repair",
    brand: "Dell",
    targetQueries: ["dell printer repair", "dell printer repair new york", "dell printer cartridge"],
    metaTitle: "Dell Printer Repair & Driver Support | From $49",
    metaDescription: "Dell printer repair: driver, Wi-Fi, offline and error fixes done remotely. We identify your exact Dell model and fix it. No fix = no fee.",
    h1: "Dell Printer Repair — Drivers, Offline & Setup Fixed Remotely",
    sub: "Dell printers are built by different manufacturers depending on the model. We identify yours and fix it properly.",
    tldr: "Dell-branded printers were made by different manufacturers depending on the model, so the right driver and fix depends on your exact model number. We identify it, install the correct driver, fix Wi-Fi, offline and scan problems remotely, and tell you honestly if the fault is hardware.",
    problems: [
      { t: "Wrong or missing driver", d: "Many Dell printer drivers are model-specific. We match your model and install it cleanly." },
      { t: "Dell printer offline", d: "Changed IP or stale port. We reset the connection and fix the address." },
      { t: "Won’t connect to Wi-Fi", d: "Wireless setup, 2.4 GHz and router settings sorted remotely." },
      { t: "Printing blank or garbled pages", d: "Driver mismatch or corrupt queue; a clean reinstall usually fixes it." },
      { t: "Cartridge not recognised", d: "We check the message and the cartridge before you buy another." },
      { t: "Scan to PC fails", d: "Scan software, permissions and network path set up properly." },
    ],
    triage: [
      { label: "Driver won’t install on Windows 10/11", remote: true },
      { label: "Printer shows offline", remote: true },
      { label: "Can’t join Wi-Fi", remote: true },
      { label: "Cartridge not recognised", remote: true },
      { label: "Pages come out streaked or with lines", remote: false },
      { label: "Grinding noise or paper jams inside", remote: false },
    ],
    remoteFix: ["Identifying the exact model and driver", "Wi-Fi and USB setup", "Offline and queue errors", "Scan configuration", "Cartridge message checks", "New computer setup"],
    needsHardware: ["Print-head or drum failure", "Roller or fuser wear", "Broken parts or loud grinding"],
    insight: { title: "Why Dell model numbers matter", body: "Dell sourced printers from several manufacturers over the years, so two Dell printers can need completely different drivers. Always start with the model on the label — we’ll read it with you in the first minute." },
    faqs: [
      { q: "How do I fix my Dell printer?", a: "Start with the exact model number, then reinstall the matching driver and check the connection. We do all of this remotely while you watch." },
      { q: "How much does Dell printer repair cost?", a: "From $49. If we can’t fix it, you pay nothing." },
      { q: "Can you help with Dell printer repair in New York?", a: "We’re based in Queens, NY and help customers across the US by remote session." },
      { q: "Where do I find Dell printer drivers?", a: "Dell’s support site lists them by model. We can pick the correct one and install it for you." },
    ],
    related: [REL.hp, REL.epson, REL.offline, REL.near],
  },

  "lexmark-printer-repair": {
    slug: "lexmark-printer-repair",
    brand: "Lexmark",
    targetQueries: ["lexmark printer repair", "lexmark dealer", "lexmark printer repair new york", "lexmark repair near me"],
    metaTitle: "Lexmark Printer Repair & Support | From $49",
    metaDescription: "Lexmark printer repair: network, driver, scan and cartridge-error fixes done remotely. Independent support — we’ll tell you if you need a dealer.",
    h1: "Lexmark Printer Repair — Network, Driver & Error Fixes",
    sub: "Looking for a Lexmark dealer? Start here: most Lexmark problems are driver, network or cartridge-message issues we can fix remotely.",
    tldr: "Most Lexmark printer problems — offline status, driver conflicts, scan-to-network failures and cartridge-error messages — are software and settings issues that can be fixed remotely from $49. We are an independent support service, not an authorised Lexmark dealer, and we’ll say clearly when a fault needs a dealer or field technician.",
    problems: [
      { t: "Lexmark printer offline", d: "Changed IP or stale port; fixed with a clean port and fixed address." },
      { t: "Driver conflicts", d: "Lexmark universal vs model drivers clashing after Windows updates." },
      { t: "Scan to network / email", d: "SMB and SMTP settings reset after router or password changes." },
      { t: "“Defective or missing cartridge”", d: "We check whether it’s seating, a chip fault or a genuine end-of-life message." },
      { t: "Won’t join Wi-Fi", d: "Wireless setup and band issues on office and home networks." },
      { t: "Fleet of Lexmark printers", d: "Consistent drivers and fixed addresses across a small office." },
    ],
    triage: [
      { label: "Printer is offline or not found", remote: true },
      { label: "Driver or Windows update broke printing", remote: true },
      { label: "Scan to network/email fails", remote: true },
      { label: "Cartridge error message", remote: true },
      { label: "Black marks, streaks or faded print", remote: false },
      { label: "Repeated jams or paper-feed noises", remote: false },
    ],
    remoteFix: ["Offline and network problems", "Driver reinstall and conflicts", "Scan-to-network/email setup", "Cartridge-message troubleshooting", "Wi-Fi setup", "Small-office standardisation"],
    needsHardware: ["Fuser or imaging unit failure", "Paper-path jams and feed rollers", "Mechanical noises and broken parts"],
    insight: { title: "“Lexmark dealer” vs remote support", body: "A dealer sells and services hardware on site. We’re independent remote support. If your problem is software, network or settings, we can fix it quickly and cheaply. If it’s hardware or you need a contract, you’ll know within minutes and can go to a dealer with an accurate fault description." },
    faqs: [
      { q: "Can you repair Lexmark printers?", a: "We fix software, driver, network and settings problems remotely. Hardware repairs need a dealer or field technician." },
      { q: "Are you an authorised Lexmark dealer?", a: "No. We’re an independent remote tech-support service." },
      { q: "How much does it cost?", a: "From $49, and no fix means no fee." },
      { q: "Do you offer Lexmark repair in New York?", a: "We’re based in Queens, NY and serve all 50 states remotely." },
    ],
    related: [REL.hp, REL.brother, REL.copier, REL.offline],
  },

  "printer-maintenance": {
    slug: "printer-maintenance",
    brand: "Printer",
    targetQueries: ["printer maintenance", "hp printer maintenance", "hp printer maintenance services", "hp printer maintenance service", "printer service contract", "hp maintenance"],
    metaTitle: "Printer Maintenance: Free Checklist + Remote Tune-Up",
    metaDescription: "Printer maintenance made simple: build a free schedule for inkjet, tank or laser printers, or book a remote tune-up from $49. HP, Canon, Epson, Brother.",
    h1: "Printer Maintenance — Free Schedule Builder & Remote Tune-Up",
    sub: "Keep your printer printing: build your maintenance schedule in 10 seconds, or let us do the software side for you.",
    tldr: "Good printer maintenance means printing regularly, keeping firmware and drivers current, running the built-in head or alignment clean only when needed, and cleaning paper-path dust on a schedule. Use the builder below for your printer type, or book a remote tune-up from $49 and we’ll do the software side.",
    problems: [
      { t: "Streaky or faded prints", d: "Usually a head clean or alignment — not a new printer." },
      { t: "Connection keeps dropping", d: "Fixed IP, firmware and sleep settings prevent most offline problems." },
      { t: "Slow printing", d: "Outdated drivers and a clogged queue; a tune-up fixes both." },
      { t: "Ink or toner waste", d: "Wrong print-quality settings and excess cleaning cycles." },
      { t: "Paper jams", d: "Dust, wrong paper and worn rollers; prevention beats repair." },
      { t: "Firmware & security", d: "Old firmware misses fixes and can break Wi-Fi after router updates." },
    ],
    triage: [
      { label: "Printer is slow or disconnects", remote: true },
      { label: "Needs firmware / driver update", remote: true },
      { label: "Print quality settings or alignment", remote: true },
      { label: "Ink or toner usage seems too high", remote: true },
      { label: "Rollers slip or paper jams constantly", remote: false },
      { label: "Visible damage or leaking ink", remote: false },
    ],
    remoteFix: ["Driver and firmware updates", "Fixed IP and Wi-Fi stability", "Print-quality and alignment settings", "Queue and spooler clean-up", "Scan and software checks", "Setup of ink / toner alerts"],
    needsHardware: ["Roller and fuser replacement", "Cleaning inside the paper path", "Leaking or damaged parts"],
    tool: "maintenance",
    insight: { title: "The cheapest maintenance rule", body: "Print something in colour at least once a week. Inkjet heads dry out when idle, and repeated head-cleaning cycles use more ink than regular printing does." },
    faqs: [
      { q: "How often should I maintain my printer?", a: "Print weekly, check for firmware/driver updates every few months, and clean the paper path every few months for busy printers. Use the schedule builder for your type." },
      { q: "Do you offer HP printer maintenance services?", a: "Yes — remote software maintenance for HP printers: drivers, firmware, network stability and settings, from $49." },
      { q: "Is there a printer service contract?", a: "We offer one-off remote tune-ups. Hardware service contracts are provided by dealers and manufacturers." },
      { q: "Does running head cleaning too often hurt?", a: "It wastes ink. Clean only when you see streaks, and run a nozzle check first." },
    ],
    related: [REL.hp, REL.epson, REL.canon, REL.offline],
  },
};

export const ALL_CONV_SLUGS = Object.keys(CONV_PAGES);
