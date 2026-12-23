import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  box: (
    <>
      <rect x="10" y="8" width="28" height="34" rx="3" />
      <path d="M10 16h28M30 25v6" />
      <path d="M4 8v34M2 8h4M2 42h4" opacity=".6" />
    </>
  ),
  panel: (
    <>
      <rect x="8" y="5" width="32" height="38" rx="3" />
      <rect x="18" y="10" width="12" height="7" rx="1.5" />
      <path d="M14 23h6M28 23h6M14 29h6M28 29h6M14 35h6M28 35h6M24 17v22" />
    </>
  ),
  bolt: <path d="M27 4 12 27h11l-3 17 16-24H25z" />,
  store: (
    <>
      <path d="M6 18 10 8h28l4 10" />
      <path d="M6 18c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0" />
      <path d="M9 22v18h30V22M20 40V30h8v10" />
    </>
  ),
  screen: (
    <>
      <rect x="5" y="8" width="38" height="24" rx="2" />
      <path d="M12 16h4M20 16h4M28 16h4M12 24h4M20 24h4M28 24h4M18 32l-3 9M30 32l3 9" />
    </>
  ),
  pump: (
    <>
      <circle cx="20" cy="26" r="11" />
      <path d="M20 15v-6h14v6M31 26h12M8 38h24" />
      <path d="M16 26a4 4 0 0 1 8 0" />
    </>
  ),
  gov: <path d="M6 18 24 7l18 11zM10 18v18M18 18v18M30 18v18M38 18v18M5 41h38" />,
  crane: <path d="M10 42V8h4v34M14 10h28M14 10l8 8M38 10v10M35 20h6v6h-6zM5 42h16" />,
  fire: (
    <>
      <rect x="9" y="6" width="30" height="36" rx="3" />
      <path d="M24 14c4 5 7 8 7 12a7 7 0 0 1-14 0c0-3 2-5 3-6 1 3 2 4 4 4-1-4 0-7 0-10z" />
    </>
  ),
  mail: (
    <>
      <rect x="5" y="10" width="38" height="28" rx="3" />
      <path d="m6 12 18 14 18-14" />
    </>
  ),
  phone: (
    <>
      <rect x="14" y="4" width="20" height="40" rx="4" />
      <path d="M21 38h6" />
    </>
  ),
  ruler: (
    <>
      <rect x="4" y="16" width="40" height="16" rx="2" />
      <path d="M11 16v6M18 16v9M25 16v6M32 16v9M39 16v6" />
    </>
  ),
  cog: (
    <>
      <circle cx="24" cy="24" r="7" />
      <path d="M24 5v7M24 36v7M5 24h7M36 24h7M10.6 10.6l5 5M32.4 32.4l5 5M10.6 37.4l5-5M32.4 15.6l5-5" />
    </>
  ),
  truck: (
    <>
      <path d="M3 12h26v22H3zM29 20h9l7 7v7H29z" />
      <circle cx="12" cy="36" r="4" />
      <circle cx="36" cy="36" r="4" />
    </>
  ),
  chat: (
    <>
      <path d="M6 9h36v24H20l-9 7v-7H6z" />
      <path d="M14 19h20M14 25h12" />
    </>
  ),
  arrow: <path d="M14 34 34 14M18 14h16v16" />,
  right: <path d="M8 24h32M28 12l12 12-12 12" />,
  shield: (
    <>
      <path d="M24 4 8 10v12c0 10 7 18 16 22 9-4 16-12 16-22V10z" />
      <path d="m17 24 5 5 9-10" />
    </>
  ),
  badge: (
    <>
      <circle cx="24" cy="19" r="12" />
      <path d="m17 29-3 15 10-5 10 5-3-15" />
      <path d="m19 19 4 4 7-7" />
    </>
  ),
  user: (
    <>
      <circle cx="24" cy="15" r="8" />
      <path d="M8 43c0-9 7-15 16-15s16 6 16 15" />
    </>
  ),
  pin: (
    <>
      <path d="M24 44S10 30 10 19a14 14 0 0 1 28 0c0 11-14 25-14 25z" />
      <circle cx="24" cy="19" r="5" />
    </>
  ),
  doc: (
    <>
      <path d="M12 4h17l9 9v31H12z" />
      <path d="M29 4v9h9M18 24h14M18 31h14M18 38h8" />
    </>
  ),
  bldg: (
    <>
      <rect x="10" y="5" width="28" height="38" rx="2" />
      <path d="M17 12h4M27 12h4M17 19h4M27 19h4M17 26h4M27 26h4M21 43v-8h6v8" />
    </>
  ),
  water: (
    <>
      <path d="M24 5c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22z" />
      <path d="M18 29a6 6 0 0 0 6 6" />
    </>
  ),
  school: (
    <>
      <path d="M4 18 24 8l20 10-20 10z" />
      <path d="M12 22v10c0 3 6 6 12 6s12-3 12-6V22M44 18v12" />
    </>
  ),
  tent: <path d="M24 6 6 40h36zM24 6v34M18 40l6-12 6 12M24 6V2" />,
  check: (
    <>
      <circle cx="24" cy="24" r="19" />
      <path d="m15 24 6 6 12-13" />
    </>
  ),
  cart: (
    <>
      <path d="M4 6h6l5 26h24l4-18H13" />
      <circle cx="18" cy="40" r="3" />
      <circle cx="36" cy="40" r="3" />
    </>
  ),
  layers: <path d="M24 5 4 15l20 10 20-10zM4 24l20 10 20-10M4 33l20 10 20-10" />,
};

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "w-7 h-7",
  strokeWidth = 2.4,
}: {
  name: IconName | string;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`flex-none ${className}`}
    >
      {paths[name] ?? paths.check}
    </svg>
  );
}
