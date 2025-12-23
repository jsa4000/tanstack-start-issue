import { ScriptOnce as ScriptOnceBase } from "@tanstack/react-router";

export function ScriptOnce({ children }: { children: string }) {
  return <ScriptOnceBase>{children}</ScriptOnceBase>;
}
