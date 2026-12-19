import type { CSSProperties, ReactNode } from "react";

/** Callback requests now go through the one chat widget. */
export function CallbackButton({ className, style }: { className?: string; style?: CSSProperties; children?: ReactNode }) {
  return <a href="#chat" className={className} style={style}>💬 Chat With Us</a>;
}
