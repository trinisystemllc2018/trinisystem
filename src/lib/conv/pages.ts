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
  problemsHeading?: string;
  readyHeading?: string;
  moreHeading?: string;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

const REL = {
  epson: { href: "/epson-printer-repair", label: "Epson Printer Repair" },
  hp: { href: "/hp-printer-repair", label: "HP Printer Repair" },
  canon: { href: "/canon-printer-repair", label: "Canon Printer Repair" },
  brother: { href: "/brother-printer-repair", label: "Brother Printer Repair" },
  near: { href: "/printer-repair-near-me", label: "Printer Repair Near Me" },
  offline: { href: "/printer-offline-fix", label: "Fix a Printer That Is Offline" },
  maint: { href: "/printer-maintenance", label: "Printer Maintenance" },
  pc: { href: "/computer-help", label: "Computer Help & Remote PC Support" },
  virus: { href: "/virus-removal", label: "Remote Virus & Malware Removal" },
  gmail: { href: "/how-to/gmail-help", label: "Gmail Help for Seniors" },
  facebook: { href: "/how-to/facebook-help", label: "Facebook Help for Seniors" },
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
      { q: "Do you cover New York?", a: "We’re based in Queens, NY and serve every US state, remotely. Chat with us and we’ll connect while you’re at the machine." },
      { q: "Which copier brands do you support?", a: "Canon, HP, Ricoh, Konica Minolta, Kyocera, Toshiba, Xerox and Epson, for software and network issues." },
    ],
    related: [REL.canon, REL.hp, REL.epson, REL.offline],
  },

  "printer-offline-fix": {
    slug: "printer-offline-fix",
    brand: "Printer",
    targetQueries: ["printer offline fix", "how to fix printer offline", "printer offline windows 11", "printer is offline how to fix", "hp printer offline", "canon printer offline", "epson printer offline", "brother printer offline"],
    metaTitle: "Printer Offline Fix — HP, Canon, Epson, Brother",
    metaDescription: "Printer showing offline? Fix it in minutes: 6 steps for Windows 10/11 and Mac, any brand. Still offline? We fix it remotely from $49. No fix = no fee.",
    h1: "How to Fix a Printer That Shows Offline (HP, Canon, Epson & Brother)",
    sub: "Follow the six steps below, in order. Most offline printers are back online by step 4. If yours is not, we can connect remotely and fix it for you.",
    tldr: "A printer shows offline when your computer cannot talk to it: usually a Wi-Fi change, a stuck print queue, the “Use Printer Offline” setting, or an outdated port or driver. Turn the printer off and on, make sure it is on the same Wi-Fi as your computer, clear the print queue, uncheck “Use Printer Offline”, then remove and re-add the printer. Still offline after that? It is a port, driver or network setting, which we can fix remotely.",
    problemsHeading: "Why a printer goes offline",
    readyHeading: "Still showing offline? Let us fix it.",
    moreHeading: "More printer offline help",
    problems: [
      { t: "Wi-Fi or router changed", d: "A new router, password or network name leaves the printer on the old network, so your computer cannot find it." },
      { t: "“Use Printer Offline” is ticked", d: "Windows can switch this on after a failed print and keep the printer offline even when it is fine." },
      { t: "Stuck print job", d: "One failed document blocks the queue and the printer looks offline until the queue is cleared." },
      { t: "Wrong port or changed IP address", d: "The printer was given a new IP address but Windows still points at the old one." },
      { t: "Driver damaged by an update", d: "A Windows update can break the driver or switch the printer to the wrong one." },
      { t: "Printer asleep or in an error state", d: "A jam, open cover or low-ink warning can make the printer stop answering." },
    ],
    triage: [
      { label: "Printer says offline on my Windows PC", remote: true },
      { label: "Printer worked until I changed my Wi-Fi or router", remote: true },
      { label: "Print jobs are stuck in the queue", remote: true },
      { label: "Printer was offline after a Windows update", remote: true },
      { label: "Printer will not power on at all", remote: false },
      { label: "Printer shows a paper jam or hardware error that does not clear", remote: false },
    ],
    remoteFix: ["Clearing the print queue and restarting the print spooler", "Turning off “Use Printer Offline” and setting the default printer", "Rebuilding the printer port and setting a fixed IP address", "Reinstalling the correct driver for Windows 10/11 or Mac", "Reconnecting the printer to your Wi-Fi", "Setting up HP Smart, Canon, Epson or Brother software again"],
    needsHardware: ["Printer does not turn on or loses power", "Paper jam or error that returns after clearing it", "Printhead, roller or fuser failure", "Wi-Fi module fault after trying every software fix"],
    insight: { title: "The 6 steps, in order", body: "1) Turn the printer off, unplug it for 30 seconds, and turn it back on. 2) Check the printer and your computer are on the same Wi-Fi network (not a guest network). 3) On Windows open Settings → Bluetooth & devices → Printers & scanners, choose the printer, open the print queue and cancel every job. 4) In the print queue’s Printer menu, make sure “Use Printer Offline” is unticked. 5) Remove the printer and add it again. 6) Download the current driver from the maker’s own support site. On a Mac, open System Settings → Printers & Scanners, remove the printer, and add it again. If it is still offline, the cause is almost always the port, IP address or driver." },
    faqs: [
      { q: "Why does my printer keep saying offline?", a: "Usually because the connection between your computer and the printer was interrupted: a Wi-Fi change, a stuck print job, the Use Printer Offline setting, or a changed IP address. Clearing the queue and re-adding the printer fixes most cases." },
      { q: "How do I get my printer back online on Windows 11?", a: "Go to Settings → Bluetooth & devices → Printers & scanners, select your printer, open the print queue, cancel stuck jobs and make sure Use Printer Offline is not ticked. If it stays offline, remove the printer and add it again." },
      { q: "Does this work for HP, Canon, Epson and Brother?", a: "Yes. The offline problem is caused by Windows or Mac and your network, so the steps are the same for every brand. Brand-specific tools such as HP Smart are only needed if you have to reinstall the connection." },
      { q: "Can you fix my offline printer remotely?", a: "Yes, in most cases. You chat with us, we connect to your computer while you watch, and we fix the port, driver or network setting. Remote service starts at $49 and you pay nothing if we cannot fix it." },
      { q: "Will a new printer fix it?", a: "Usually not. Offline errors are almost always a software or network setting, so buying a new printer would give you the same problem. Try the steps above or book a remote fix first." },
    ],
    related: [REL.hp, REL.canon, REL.epson, REL.brother, REL.offline],
  },

  "is-remote-computer-repair-safe": {
    slug: "is-remote-computer-repair-safe",
    brand: "Remote PC",
    targetQueries: ["is remote computer repair safe", "is remote tech support safe", "how does remote computer repair work", "remote pc support", "online computer tech support", "remote tech support scam"],
    metaTitle: "Is Remote Computer Repair Safe? How It Works",
    metaDescription: "Is remote computer repair safe? Yes, if you start the contact. How a remote session works, the scam signs to avoid, and what a safe technician does.",
    h1: "Is Remote Computer Repair Safe? How Online Tech Support Works",
    sub: "Remote repair is safe when you choose the company, start the call yourself, and watch the screen. Here is how a session works and how to spot a scam.",
    tldr: "Remote computer repair is safe when you contact a company you chose yourself, you watch everything on screen, you never share passwords or verification codes, and you end the session when the work is finished. It is a scam when someone contacts you first, for example through a pop-up or an unexpected call, or asks for gift cards or cryptocurrency.",
    problemsHeading: "How a safe remote session works",
    readyHeading: "Want a technician you can watch work?",
    moreHeading: "More remote support help",
    problems: [
      { t: "You start the contact", d: "You contact the company yourself, using a number you found. A legitimate company does not cold-call you or use a pop-up warning." },
      { t: "A one-time code connects the session", d: "You open a remote-support tool and give a one-time code. Without it, the technician cannot connect." },
      { t: "You watch every click", d: "You see the cursor move on your own screen and can end the session at any moment." },
      { t: "The technician does not ask for passwords", d: "If a password is needed, you type it yourself. We never ask for your passwords or verification codes." },
      { t: "Clear price before work", d: "You agree the price and the job first. Remote service from Trini System starts at $49, and there is no fee if we cannot fix the problem." },
      { t: "You end the session and remove the tool", d: "When the job is done, the session closes and you can uninstall the remote tool." },
    ],
    triage: [
      { label: "My computer is slow or has pop-ups", remote: true },
      { label: "I think I have a virus or malware", remote: true },
      { label: "My printer or Wi-Fi will not connect to my computer", remote: true },
      { label: "Someone called me or a pop-up told me to call a number", remote: false },
      { label: "My computer will not turn on", remote: false },
      { label: "The screen is cracked or the keyboard is broken", remote: false },
    ],
    remoteFix: ["Slow computer and startup clean-up", "Virus, malware and pop-up removal", "Printer, driver and Wi-Fi problems", "Windows updates and errors", "Email, Gmail and account sign-in help", "Software installs and setup"],
    needsHardware: ["Computer that will not power on", "Cracked screen or broken keyboard", "Failed hard drive, RAM or motherboard", "Computer with no internet connection at all"],
    insight: { title: "Scam signs: hang up if you see any of these", body: "A pop-up says your computer is infected and gives a phone number. Someone calls you unexpectedly claiming to be Microsoft, Apple or your bank. You are told to hurry. You are asked to pay with gift cards, cryptocurrency or a wire transfer. You are asked to look away from the screen while they work. Do not call numbers from pop-ups. If you already gave access, disconnect from the internet, change your passwords from a different device, and contact your bank. The FTC has more guidance at consumer.ftc.gov." },
    faqs: [
      { q: "Is remote computer repair safe?", a: "Yes, if you contact the company yourself, watch the technician work on your screen, never share passwords or verification codes, and end the session afterwards. It is not safe if someone contacts you first." },
      { q: "How does remote computer repair work?", a: "You contact a repair company and describe the problem. The technician has you open a remote-support tool and enter a one-time code. You approve the connection and watch while they diagnose and fix the problem. When they are finished, you end the session." },
      { q: "Can a technician see my private files?", a: "While connected, a technician can see what is on your screen, so close personal documents and banking pages first. Stay at the computer and end the session if anything looks wrong." },
      { q: "How do I know a tech support company is not a scam?", a: "You started the contact, you have a clear price in advance, you can watch every step, they never ask for passwords, and they do not ask for gift cards or cryptocurrency. Check reviews and their business address too." },
      { q: "What can’t be fixed remotely?", a: "Physical faults: a computer that will not power on, a cracked screen, a failed drive or a broken keyboard. A good provider tells you this before you pay." },
    ],
    related: [REL.pc, REL.virus, REL.hp, REL.offline],
  },

  "gmail-facebook-account-help": {
    slug: "gmail-facebook-account-help",
    brand: "Account",
    targetQueries: ["gmail and facebook account help", "gmail account help", "facebook account help", "online tech support for gmail", "gmail login problem help", "facebook account recovery help"],
    metaTitle: "Gmail & Facebook Account Help — Remote Guide",
    metaDescription: "Locked out of Gmail or Facebook? Official recovery steps, scam warnings and one-to-one remote help for sign-in, passwords and security. From $49.",
    h1: "Gmail and Facebook Account Help: Remote Support Guide",
    sub: "Neither Google nor Facebook has a public phone line for account help. Here is the official way back in, and how we can guide you through it step by step.",
    tldr: "Gmail and Facebook recover accounts through their own official tools, not a phone number. For Gmail use Google’s account recovery page. For Facebook use facebook.com/hacked or the login-help page. Never pay anyone who promises to unlock an account, and never share your password or verification codes. If the steps confuse you, we can connect remotely and guide you through each screen while you do the sign-in yourself.",
    problemsHeading: "Gmail and Facebook problems we help with",
    readyHeading: "Want someone to guide you through it?",
    moreHeading: "More account and email help",
    problems: [
      { t: "Forgot Gmail password or address", d: "We walk you through Google’s recovery tool and help you find which account is yours." },
      { t: "Verification code not arriving", d: "We check your phone number, backup email and settings so codes reach you." },
      { t: "Facebook account hacked", d: "We guide you through facebook.com/hacked, then lock the account down with two-factor sign-in." },
      { t: "Fake friend requests and scam messages", d: "We help you spot, report and block them, and tighten your privacy settings." },
      { t: "Spam and full Gmail storage", d: "We set up filters and clear space so email works again." },
      { t: "Photos and attachments in email", d: "We show you how to attach, resize and send pictures in Gmail." },
    ],
    triage: [
      { label: "I cannot sign in to Gmail or Facebook", remote: true },
      { label: "I do not get my verification code", remote: true },
      { label: "I get fake friend requests or scam messages", remote: true },
      { label: "My Gmail storage is full", remote: true },
      { label: "Google or Facebook has permanently disabled my account", remote: false },
      { label: "Someone is asking me to pay to unlock my account", remote: false },
    ],
    remoteFix: ["Guiding you through official Gmail and Facebook recovery", "Setting up two-factor sign-in", "Spam filters and blocking senders", "Freeing Gmail storage", "Privacy and security settings", "Sending photos and attachments"],
    needsHardware: ["Accounts that Google or Facebook has permanently disabled (only they can restore these)", "Accounts with no recovery phone, email or any proof of ownership", "Anyone offering to “unlock” an account for a fee: treat it as a scam"],
    insight: { title: "What we will not do", body: "We cannot override Google or Facebook, and nobody legitimate can. We guide you through the official recovery tools so you stay in control, and we never ask for your password or verification codes. If someone claims they can recover your account for a fee, that is a scam." },
    faqs: [
      { q: "Is there a phone number for Gmail support?", a: "Google does not offer a general phone line for Gmail account help. Use Google’s account recovery page and the Google Account Help Center. Any number advertised as Gmail support is likely a scam." },
      { q: "How do I recover a hacked Facebook account?", a: "Go to facebook.com/hacked and follow the prompts, then change your password and turn on two-factor authentication. We can guide you through each screen." },
      { q: "Can you recover my Gmail or Facebook for me?", a: "No. Only Google and Facebook can restore an account. We guide you through their official tools and help you set up the account securely afterwards." },
      { q: "Do you need my password?", a: "No. We never ask for passwords or verification codes. You type them yourself during the session." },
      { q: "How much does account help cost?", a: "Remote help starts at $49, and you do not pay if we cannot help." },
    ],
    related: [REL.gmail, REL.facebook, REL.pc, REL.virus],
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
