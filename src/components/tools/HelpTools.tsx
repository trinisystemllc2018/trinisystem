"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import type { ToolId } from "@/lib/help/types";

const card = "rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] p-5 md:p-6";
const label = "block text-sm font-bold mb-1.5 text-[var(--text)]";
const input = "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] px-3 py-2.5 text-sm";
const btn = "rounded-xl px-4 py-2.5 text-sm font-black";
const btnStyle = { background: "linear-gradient(135deg,var(--primary),var(--primary-2))", color: "var(--on-primary)" };

function Select({ v, set, opts, l }: { v: string; set: (s: string) => void; opts: [string, string][]; l: string }) {
  return (
    <label className="block">
      <span className={label}>{l}</span>
      <select className={input} value={v} onChange={(e) => set(e.target.value)}>
        {opts.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
      </select>
    </label>
  );
}

function Code({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="relative mt-2">
      <pre className="overflow-x-auto rounded-xl bg-black/80 text-green-300 text-xs p-3 pr-16 whitespace-pre-wrap">{text}</pre>
      <button
        type="button"
        className="absolute top-2 right-2 text-[11px] font-bold rounded-lg bg-white/15 text-white px-2 py-1"
        onClick={async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1500); } catch { /* ignore */ } }}
      >{ok ? "Copied" : "Copy"}</button>
    </div>
  );
}

/* ───────────── Printer Offline Doctor ───────────── */
function PrinterOfflineDoctor({ mode }: { mode?: string }) {
  const [os, setOs] = useState("win11");
  const [conn, setConn] = useState("wifi");
  const [sym, setSym] = useState("windows-only");
  const [name, setName] = useState("HP ENVY 6055e series");
  const [ip, setIp] = useState("192.168.1.50");
  const validIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(ip) && ip.split(".").every((n) => +n <= 255);
  const q = (ip || "").replace(/[^0-9.]/g, "");

  const plan = useMemo(() => {
    const p: string[] = [];
    if (conn === "usb") {
      p.push("Try another USB port directly on the PC (no hub) and a different cable.", "Remove the printer in Printers & scanners, unplug USB, plug back in and let Windows reinstall it.", "Reinstall the full driver from the manufacturer.");
      return p;
    }
    if (os === "mac") {
      p.push("System Settings → Printers & Scanners: remove the printer with − and add it again with +, choosing AirPrint.", "Restart the printer and router; make sure the Mac is on the same Wi-Fi band.", "Reserve a fixed IP for the printer in your router.");
      return p;
    }
    p.push("Restart printer, router and PC (printer unplugged 30 seconds).");
    if (sym === "windows-only") p.push("Untick Printer → Use Printer Offline in the print queue.", "Printer Properties → Ports → Configure Port → untick SNMP Status Enabled.");
    if (sym === "everywhere") p.push("Re-join Wi-Fi from the printer’s Wireless Setup Wizard (use 2.4 GHz if your model needs it).", "Check the PC is on the same network, VPN off.");
    if (sym === "ip-changed") p.push("Print the Network Configuration page for the new IP.", "Re-create the port with the commands below (builder).");
    if (sym === "repeat") p.push("Reserve a fixed IP in the router (DHCP reservation).", "Untick SNMP Status Enabled and lengthen printer sleep time.");
    p.push("Restart the Print Spooler (commands below).", "Run HP Print and Scan Doctor (HP) or the brand’s connection repair tool.");
    return p;
  }, [os, conn, sym]);

  return (
    <div className={card}>
      {mode !== "builder" && (
        <>
          <div className="grid sm:grid-cols-3 gap-4">
            <Select l="Computer" v={os} set={setOs} opts={[["win11", "Windows 11"], ["win10", "Windows 10"], ["mac", "Mac"]]} />
            <Select l="Connection" v={conn} set={setConn} opts={[["wifi", "Wi-Fi / network"], ["usb", "USB cable"]]} />
            <Select l="What happens?" v={sym} set={setSym} opts={[["windows-only", "Offline in Windows, works from phone"], ["everywhere", "Offline everywhere"], ["ip-changed", "Started after router/IP change"], ["repeat", "Keeps going offline"]]} />
          </div>
          <h3 className="font-black mt-6 mb-2 text-[var(--text)]">Your fix list, in order</h3>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[var(--text-muted)]">{plan.map((s) => <li key={s}>{s}</li>)}</ol>
        </>
      )}
      {os !== "mac" && conn !== "usb" && (
        <div className={mode !== "builder" ? "mt-6" : ""}>
          <h3 className="font-black mb-2 text-[var(--text)]">Command builder</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <label><span className={label}>Printer name (as shown in Windows)</span><input className={input} value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label><span className={label}>Printer IP address</span><input className={input} value={ip} onChange={(e) => setIp(e.target.value)} inputMode="decimal" /></label>
          </div>
          {!validIp && <p className="text-sm mt-2 text-red-500">Enter a valid IP like 192.168.1.50.</p>}
          <p className="text-xs mt-3 text-[var(--text-faint)]">Run in PowerShell as administrator.</p>
          <Code text={`Add-PrinterPort -Name "IP_${q}" -PrinterHostAddress "${q}"\nSet-Printer -Name "${name.replace(/"/g, "")}" -PortName "IP_${q}"\nGet-Printer | Select Name, PortName, PrinterStatus`} />
          <p className="text-xs mt-3 text-[var(--text-faint)]">Reset the spooler (Command Prompt, administrator):</p>
          <Code text={"net stop spooler\nnet start spooler"} />
          <p className="text-xs mt-3 text-[var(--text-faint)]">Test the connection:</p>
          <Code text={`ping ${q}`} />
        </div>
      )}
    </div>
  );
}

/* ───────────── Windows 11 Speed Doctor ───────────── */
function SpeedDoctor() {
  const [a, setA] = useState({ ram: "8", disk: "ssd", free: "ok", startup: "some", when: "always", restart: "week" });
  const set = (k: string) => (v: string) => setA((p) => ({ ...p, [k]: v }));
  const res = useMemo(() => {
    const fixes: { pts: number; t: string }[] = [];
    if (a.disk === "hdd") fixes.push({ pts: 30, t: "Your hard drive (HDD) is the biggest bottleneck. Upgrading to an SSD is the single most effective speed-up." });
    if (a.ram === "4") fixes.push({ pts: 25, t: "4 GB RAM is the bare minimum. Close background apps and consider upgrading to 8 GB or more." });
    if (a.free === "low") fixes.push({ pts: 22, t: "Under 15% free space: Settings → System → Storage → Cleanup recommendations, and move large files off the drive." });
    if (a.startup === "many") fixes.push({ pts: 20, t: "Many startup apps: Task Manager → Startup apps → disable High-impact items you don’t need." });
    if (a.when === "boot") fixes.push({ pts: 15, t: "Slow boot: disable startup apps and check Fast startup under Power options." });
    if (a.when === "hour") fixes.push({ pts: 18, t: "Slows after a while: look for a memory leak in Task Manager (sort by Memory) and update drivers." });
    if (a.when === "browser") fixes.push({ pts: 14, t: "Browser only: disable extensions, clear cache and test a fresh profile." });
    if (a.restart === "month") fixes.push({ pts: 12, t: "Restart fully (not sleep) and install pending Windows updates." });
    fixes.push({ pts: 8, t: "Set Power mode to Best performance and turn off transparency/animation effects." }, { pts: 7, t: "Run sfc /scannow and DISM /Online /Cleanup-Image /RestoreHealth." }, { pts: 6, t: "Run a full Microsoft Defender scan to rule out malware." });
    const sorted = fixes.sort((x, y) => y.pts - x.pts);
    const severity = Math.min(100, sorted.slice(0, 4).reduce((s, f) => s + f.pts, 0));
    return { sorted, severity };
  }, [a]);
  return (
    <div className={card}>
      <div className="grid sm:grid-cols-3 gap-4">
        <Select l="RAM" v={a.ram} set={set("ram")} opts={[["4", "4 GB"], ["8", "8 GB"], ["16", "16 GB or more"]]} />
        <Select l="Drive type" v={a.disk} set={set("disk")} opts={[["ssd", "SSD"], ["hdd", "Hard drive (HDD)"], ["unknown", "Not sure"]]} />
        <Select l="Free storage" v={a.free} set={set("free")} opts={[["ok", "More than 15%"], ["low", "Less than 15%"]]} />
        <Select l="Startup apps" v={a.startup} set={set("startup")} opts={[["few", "Few"], ["some", "Some"], ["many", "Lots (12+)"]]} />
        <Select l="When is it slow?" v={a.when} set={set("when")} opts={[["always", "All the time"], ["boot", "Only at startup"], ["hour", "After it’s been on a while"], ["browser", "Only in the browser"]]} />
        <Select l="Last full restart" v={a.restart} set={set("restart")} opts={[["day", "Today / yesterday"], ["week", "This week"], ["month", "Weeks ago"]]} />
      </div>
      <div className="mt-5 h-2 rounded-full bg-[var(--border)] overflow-hidden"><div className="h-full" style={{ width: `${res.severity}%`, ...btnStyle }} /></div>
      <p className="text-xs mt-1 text-[var(--text-faint)]">Likely slowdown severity: {res.severity}/100 (a guide, not a measurement)</p>
      <ol className="list-decimal pl-5 mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">{res.sorted.slice(0, 6).map((f) => <li key={f.t}>{f.t}</li>)}</ol>
    </div>
  );
}

/* ───────────── Windows 11 Install Checker ───────────── */
function InstallChecker() {
  const [v, setV] = useState({ free: "10", usb: "16", ram: "8", disk: "256", tpm: "yes", uefi: "yes" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((p) => ({ ...p, [k]: e.target.value }));
  const rows = [
    { name: "Free space to download ISO (≈ 7 GB)", ok: +v.free >= 8, fix: "Free up space or save the ISO to an external drive." },
    { name: "USB drive at least 8 GB", ok: +v.usb >= 8, fix: "Use an 8 GB or larger USB drive (16 GB is safer)." },
    { name: "RAM at least 4 GB", ok: +v.ram >= 4, fix: "Windows 11 requires 4 GB RAM minimum." },
    { name: "Storage at least 64 GB", ok: +v.disk >= 64, fix: "Windows 11 requires 64 GB minimum storage." },
    { name: "TPM 2.0", ok: v.tpm === "yes", fix: "Check with tpm.msc; some PCs enable TPM/PTT in BIOS." },
    { name: "UEFI + Secure Boot capable", ok: v.uefi === "yes", fix: "Check msinfo32 → BIOS Mode: UEFI." },
  ];
  const pass = rows.every((r) => r.ok);
  return (
    <div className={card}>
      <div className="grid sm:grid-cols-3 gap-4">
        <label><span className={label}>Free space on PC (GB)</span><input type="number" min={0} className={input} value={v.free} onChange={set("free")} /></label>
        <label><span className={label}>USB drive size (GB)</span><input type="number" min={0} className={input} value={v.usb} onChange={set("usb")} /></label>
        <label><span className={label}>RAM (GB)</span><input type="number" min={0} className={input} value={v.ram} onChange={set("ram")} /></label>
        <label><span className={label}>Drive size (GB)</span><input type="number" min={0} className={input} value={v.disk} onChange={set("disk")} /></label>
        <Select l="TPM 2.0" v={v.tpm} set={(s) => setV((p) => ({ ...p, tpm: s }))} opts={[["yes", "Yes"], ["no", "No / not sure"]]} />
        <Select l="UEFI & Secure Boot" v={v.uefi} set={(s) => setV((p) => ({ ...p, uefi: s }))} opts={[["yes", "Yes"], ["no", "No / not sure"]]} />
      </div>
      <ul className="mt-5 space-y-2 text-sm">
        {rows.map((r) => (
          <li key={r.name} className="flex gap-2 text-[var(--text)]"><span>{r.ok ? "✅" : "❌"}</span><span><strong>{r.name}</strong>{!r.ok && <span className="block text-[var(--text-muted)]">{r.fix}</span>}</span></li>
        ))}
      </ul>
      <p className="mt-4 font-black text-[var(--text)]">{pass ? "You look ready to download and install Windows 11." : "Fix the red items first."}</p>
    </div>
  );
}

/* ───────────── GPS Map Update Planner ───────────── */
function MapPlanner() {
  const [brand, setBrand] = useState("garmin");
  const [preset, setPreset] = useState("6");
  const [size, setSize] = useState("6");
  const [mbps, setMbps] = useState("25");
  const [pcFree, setPcFree] = useState("40");
  const [devFree, setDevFree] = useState("8");
  const [trip, setTrip] = useState("");
  const gb = Math.max(0, +size || 0);
  const dl = gb ? (gb * 8192) / (Math.max(1, +mbps) * 0.7) / 60 : 0; // minutes
  const install = gb * 6; // minutes, conservative
  const total = Math.ceil(dl + install);
  const needPc = gb * 2;
  const startBy = trip ? new Date(new Date(trip).getTime() - 3 * 86400000).toLocaleDateString() : "";
  const fmt = (m: number) => (m < 60 ? `${Math.ceil(m)} min` : `${(m / 60).toFixed(1)} h`);
  const app = brand === "garmin" ? "Garmin Express (garmin.com/express)" : "TomTom MyDrive Connect (tomtom.com)";
  const checks = [
    { ok: +pcFree >= needPc, t: `PC free space ≥ ${needPc.toFixed(0)} GB (download + unpacking)` },
    { ok: +devFree >= gb, t: `Device/SD free space ≥ ${gb} GB — otherwise add a microSD card` },
  ];
  const text = `Map update plan\nApp: ${app}\nMap size: ${gb} GB\nDownload ≈ ${fmt(dl)}, install ≈ ${fmt(install)}${startBy ? `\nStart by: ${startBy}` : ""}`;
  return (
    <div className={card}>
      <div className="grid sm:grid-cols-3 gap-4">
        <Select l="Brand" v={brand} set={setBrand} opts={[["garmin", "Garmin"], ["tomtom", "TomTom"]]} />
        <Select l="Map size (estimate)" v={preset} set={(s) => { setPreset(s); if (s !== "custom") setSize(s); }} opts={[["3", "Small region ≈ 3 GB"], ["6", "Country-size ≈ 6 GB"], ["10", "Continent ≈ 10 GB"], ["custom", "Custom"]]} />
        <label><span className={label}>Map size (GB)</span><input type="number" min={0} className={input} value={size} onChange={(e) => { setSize(e.target.value); setPreset("custom"); }} /></label>
        <label><span className={label}>Internet speed (Mbps)</span><input type="number" min={1} className={input} value={mbps} onChange={(e) => setMbps(e.target.value)} /></label>
        <label><span className={label}>PC free space (GB)</span><input type="number" min={0} className={input} value={pcFree} onChange={(e) => setPcFree(e.target.value)} /></label>
        <label><span className={label}>Device / SD free (GB)</span><input type="number" min={0} className={input} value={devFree} onChange={(e) => setDevFree(e.target.value)} /></label>
        <label><span className={label}>Trip date (optional)</span><input type="date" className={input} value={trip} onChange={(e) => setTrip(e.target.value)} /></label>
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mt-5 text-center">
        {[["Download", fmt(dl)], ["Install / transfer", fmt(install)], ["Total ≈", fmt(total)]].map(([k, val]) => (
          <div key={k} className="rounded-xl p-3 bg-[var(--bg)] border border-[var(--border)]"><p className="text-[11px] uppercase tracking-widest text-[var(--text-faint)]">{k}</p><p className="font-black text-lg text-[var(--text)]">{val}</p></div>
        ))}
      </div>
      <ul className="mt-4 space-y-1.5 text-sm text-[var(--text)]">{checks.map((c) => <li key={c.t}>{c.ok ? "✅" : "⚠️"} {c.t}</li>)}</ul>
      {startBy && <p className="mt-3 text-sm font-bold text-[var(--text)]">Start by {startBy} to leave a 3-day safety buffer.</p>}
      <p className="mt-3 text-xs text-[var(--text-faint)]">Use {app}. Sizes and times are planning estimates; the app shows the exact size before you install.</p>
      <Code text={text} />
    </div>
  );
}

/* ───────────── Garmin Express readiness ───────────── */
function GarminReady() {
  const [os, setOs] = useState("detecting…");
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const ua = navigator.userAgent;
    setOs(/Windows/.test(ua) ? "Windows" : /Mac/.test(ua) ? "macOS" : /Android|iPhone|iPad/.test(ua) ? "a phone/tablet (use a computer)" : "unknown");
  }, []);
  const items = ["I have a data-capable USB cable (not charge-only)", "I have administrator rights on this computer", "My Windows isn’t in S mode (Settings → System → About)", "I have 10+ GB free on my system drive", "I have a Garmin account (or will create one)"];
  const n = items.filter((i) => done[i]).length;
  return (
    <div className={card}>
      <p className="text-sm text-[var(--text)]">Detected: <strong>{os}</strong>{os === "Windows" || os === "macOS" ? " — Garmin Express supports this." : ""}</p>
      <ul className="mt-3 space-y-2">{items.map((i) => (
        <li key={i}><label className="flex gap-2 text-sm text-[var(--text)]"><input type="checkbox" checked={!!done[i]} onChange={(e) => setDone((p) => ({ ...p, [i]: e.target.checked }))} />{i}</label></li>
      ))}</ul>
      <p className="mt-3 text-sm font-bold text-[var(--text)]">{n}/{items.length} ready</p>
      <a href="https://www.garmin.com/express" target="_blank" rel="noopener noreferrer" className={`${btn} inline-block mt-3`} style={btnStyle}>Go to garmin.com/express →</a>
    </div>
  );
}

/* ───────────── Gmail photo picker ───────────── */
function PhotoPicker() {
  const [dev, setDev] = useState("computer");
  const [goal, setGoal] = useState("attach");
  const steps = dev === "computer"
    ? goal === "attach" ? ["Compose → click the paperclip.", "Pick the photo(s) → Open.", "Send."] : goal === "inline" ? ["Compose → place the cursor in the message.", "Click Insert photo → Upload.", "Choose Inline → Insert."] : ["Compose → paperclip → choose many photos (keep under about 18 MB total).", "Over the limit? Resize with the tool below or insert a Google Drive link."]
    : goal === "inline" ? ["The Gmail phone app attaches photos rather than placing them in the text.", "For inline pictures use Gmail on a computer."] : ["Open Compose → tap the paperclip → Attach file or Insert from Drive.", "Or open the photo → Share → Gmail.", "Large batch? Use a Google Photos/Drive link."];
  return (
    <div className={card}>
      <div className="grid sm:grid-cols-2 gap-4">
        <Select l="Device" v={dev} set={setDev} opts={[["computer", "Computer"], ["phone", "iPhone / Android"]]} />
        <Select l="Goal" v={goal} set={setGoal} opts={[["attach", "Send as attachment"], ["inline", "Show in the message body"], ["many", "Send many / big photos"]]} />
      </div>
      <ol className="list-decimal pl-5 mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
    </div>
  );
}

/* ───────────── Email photo resizer (runs in the browser) ───────────── */
type Out = { name: string; url: string; before: number; after: number };
function Resizer() {
  const [max, setMax] = useState("1600");
  const [q, setQ] = useState("0.82");
  const [out, setOut] = useState<Out[]>([]);
  const [busy, setBusy] = useState(false);
  const urls = useRef<string[]>([]);
  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  async function run(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    const res: Out[] = [];
    for (const f of Array.from(files).slice(0, 12)) {
      try {
        const bmp = await createImageBitmap(f);
        const s = Math.min(1, +max / Math.max(bmp.width, bmp.height));
        const c = document.createElement("canvas");
        c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
        c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
        const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/jpeg", +q));
        if (blob) { const url = URL.createObjectURL(blob); urls.current.push(url); res.push({ name: f.name.replace(/\.[^.]+$/, "") + "-email.jpg", url, before: f.size, after: blob.size }); }
      } catch { /* skip unreadable file */ }
    }
    setOut(res); setBusy(false);
  }
  const mb = (b: number) => (b / 1048576).toFixed(2) + " MB";
  const total = out.reduce((s, o) => s + o.after, 0);
  return (
    <div className={card}>
      <div className="grid sm:grid-cols-3 gap-4">
        <Select l="Longest side" v={max} set={setMax} opts={[["1024", "1024 px (small)"], ["1600", "1600 px (recommended)"], ["2400", "2400 px (large)"]]} />
        <Select l="Quality" v={q} set={setQ} opts={[["0.7", "Smaller file"], ["0.82", "Balanced"], ["0.92", "Best quality"]]} />
        <label><span className={label}>Photos (up to 12)</span><input type="file" accept="image/*" multiple className={input} onChange={(e) => run(e.target.files)} /></label>
      </div>
      <p className="text-xs mt-3 text-[var(--text-faint)]">Everything happens in your browser. Nothing is uploaded. Re-saving also removes location data stored in photos.</p>
      {busy && <p className="mt-3 text-sm text-[var(--text)]">Resizing…</p>}
      {out.length > 0 && (
        <div className="mt-4 space-y-2">
          {out.map((o) => (
            <div key={o.url} className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--text)] rounded-xl border border-[var(--border)] p-3">
              <span>{o.name} · {mb(o.before)} → <strong>{mb(o.after)}</strong></span>
              <a href={o.url} download={o.name} className={btn} style={btnStyle}>Download</a>
            </div>
          ))}
          <p className="text-sm font-bold text-[var(--text)]">Total {mb(total)} {total < 18 * 1048576 ? "— safe for Gmail’s 25 MB limit ✅" : "— still large; resize smaller or share a Drive link ⚠️"}</p>
        </div>
      )}
    </div>
  );
}

export function HelpTool({ id, props }: { id: ToolId; props?: Record<string, string> }) {
  switch (id) {
    case "printer-offline-doctor": return <PrinterOfflineDoctor mode={props?.mode} />;
    case "windows-11-speed-doctor": return <SpeedDoctor />;
    case "windows-11-install-checker": return <InstallChecker />;
    case "gps-map-update-planner": return <MapPlanner />;
    case "garmin-express-readiness": return <GarminReady />;
    case "gmail-photo-picker": return <PhotoPicker />;
    case "email-photo-resizer": return <Resizer />;
  }
}
