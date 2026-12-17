"use client";
import { useState } from "react";
import Link from "next/link";
import { BOOKING_HREF } from "@/lib/utils";

const card = "rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)]";
const cta = { background: "linear-gradient(135deg,#f97316,#ef4444)", color: "#fff", boxShadow: "0 10px 30px rgba(239,68,68,0.35)" };

/** 60-second triage: tick symptoms → "remote-fixable?" verdict → book CTA */
export function Triage({ items, brand }: { items: { label: string; remote: boolean }[]; brand: string }) {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const picked = items.filter((i) => on[i.label]);
  const hw = picked.some((i) => !i.remote);
  return (
    <div className={`${card} p-5 md:p-6`} id="check">
      <h3 className="text-xl font-black text-[var(--text)]">Free 60-second check</h3>
      <p className="text-sm text-[var(--text-muted)] mb-4">Tick what’s happening with your {brand.toLowerCase()} and we’ll tell you if it can be fixed remotely.</p>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.label}>
            <label className="flex gap-3 items-start cursor-pointer text-sm text-[var(--text)] rounded-xl border border-[var(--border)] px-3 py-2.5 hover:border-[var(--primary)]">
              <input type="checkbox" className="mt-0.5" checked={!!on[i.label]} onChange={(e) => setOn((p) => ({ ...p, [i.label]: e.target.checked }))} />
              {i.label}
            </label>
          </li>
        ))}
      </ul>
      {picked.length > 0 && (
        <div className="mt-4 rounded-xl p-4 border" style={{ borderColor: hw ? "rgba(245,158,11,.5)" : "rgba(16,185,129,.5)", background: hw ? "rgba(245,158,11,.08)" : "rgba(16,185,129,.08)" }}>
          <p className="font-black text-[var(--text)]">{hw ? "Possibly a hardware fault — let’s confirm" : "Good news — this is usually fixable remotely"}</p>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            {hw ? "Some symptoms point to a worn part. We’ll check in a few minutes and tell you honestly; if it needs a technician on site you pay nothing." : "These are software, network or settings problems. Most are fixed in one session while you watch."}
          </p>
          <Link href={BOOKING_HREF} className="inline-block mt-3 rounded-xl px-5 py-3 font-black text-sm" style={cta}>Chat With Us — No Fix = No Fee →</Link>
        </div>
      )}
    </div>
  );
}

/** Maintenance schedule builder */
export function MaintenanceBuilder() {
  const [type, setType] = useState("inkjet");
  const [use, setUse] = useState("home");
  const heavy = use === "office";
  const plan: Record<string, string[]> = {
    Weekly: [type === "laser" ? "Print a page (keeps toner and rollers moving)" : "Print a colour page so nozzles don’t dry out", "Check the paper tray for curled or damp paper"],
    Monthly: ["Run a nozzle/print-quality check — clean heads only if streaks appear", "Wipe the outside and the paper-feed area with a dry lint-free cloth", heavy ? "Clear the print queue and restart the printer" : "Restart the printer and router"],
    Quarterly: ["Check for firmware and driver updates", type === "tank" ? "Check ink levels visually and top up before they hit the bottom" : "Check cartridge/toner levels and order ahead", "Confirm the printer still has its fixed IP / saved Wi-Fi", heavy || type === "laser" ? "Clean the paper path and feed rollers per the manual" : "Run an alignment page"],
    Yearly: ["Deep-clean dust from vents and trays (power off)", "Replace feed rollers or maintenance kit if jams are increasing", "Review settings: sleep time, print quality, double-sided default"],
  };
  const sel = "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] px-3 py-2.5 text-sm";
  return (
    <div className={`${card} p-5 md:p-6`}>
      <h3 className="text-xl font-black text-[var(--text)]">Your printer maintenance schedule</h3>
      <div className="grid sm:grid-cols-2 gap-4 my-4">
        <label className="text-sm font-bold text-[var(--text)]">Printer type
          <select className={`${sel} mt-1.5`} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="inkjet">Inkjet (cartridges)</option><option value="tank">Ink tank (EcoTank / Smart Tank)</option><option value="laser">Laser (toner)</option>
          </select></label>
        <label className="text-sm font-bold text-[var(--text)]">Where is it used?
          <select className={`${sel} mt-1.5`} value={use} onChange={(e) => setUse(e.target.value)}>
            <option value="home">Home / light use</option><option value="office">Office / heavy use</option>
          </select></label>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {Object.entries(plan).map(([k, v]) => (
          <div key={k} className="rounded-xl border border-[var(--border)] p-4">
            <p className="font-black text-sm mb-2" style={{ color: "var(--primary)" }}>{k}</p>
            <ul className="list-disc pl-4 space-y-1 text-sm text-[var(--text-muted)]">{v.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
