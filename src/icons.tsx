import {
  UserRound,
  BriefcaseBusiness,
  Layers,
  Folder,
  FileCode,
  Globe,
  Terminal,
  FileText,
  Gamepad2,
  Car,
} from "lucide-react";
import type { IconName } from "./types";
const symbols = {
  doc: UserRound,
  log: BriefcaseBusiness,
  sys: Layers,
  folder: Folder,
  proj: FileCode,
  live: Globe,
  term: Terminal,
  pdf: FileText,
  game: Gamepad2,
  bat: Car,
};
export function Icon({ name }: { name: IconName }) {
  const Cmp = symbols[name];
  return (
    <Cmp
      className="symbol"
      strokeWidth={1.55}
      fill={name === "folder" ? "#b43842" : "none"}
    />
  );
}
export function MinGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3">
      <path
        d="M2 9h8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function MaxGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3">
      <rect
        x="2"
        y="2"
        width="8"
        height="8"
        rx="1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}
export function CloseGlyph() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3">
      <path
        d="M2.5 2.5l7 7M9.5 2.5l-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
