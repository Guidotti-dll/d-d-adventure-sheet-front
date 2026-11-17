import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      {...props}
    >
      {children}
    </svg>
  );
}

const navigationIconProps = {
  width: 21,
  height: 21,
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function DiceIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden>
      <rect x="8" y="8" width="18" height="18" rx="3" stroke="#f05a4a" strokeWidth="1.8" />
      <circle cx="13.2" cy="13.2" r="1.35" fill="#f05a4a" />
      <circle cx="20.8" cy="13.2" r="1.35" fill="#f05a4a" />
      <circle cx="13.2" cy="20.8" r="1.35" fill="#f05a4a" />
      <circle cx="20.8" cy="20.8" r="1.35" fill="#f05a4a" />
    </svg>
  );
}

export function GridIcon() { return <svg {...navigationIconProps}><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></svg>; }
export function SwordsIcon({ className, ...props }: IconProps = {}) { return <Icon className={className} {...props}><path d="m5 5 14 14M19 5 5 19M7 7l3 3M17 7l-3 3" /></Icon>; }
export function UserIcon({ large = false, className, ...props }: IconProps & { large?: boolean } = {}) { return <Icon className={large ? "mx-auto h-9 w-9 text-slate-500" : className} {...props}><circle cx="12" cy="8" r="3.5" /><path d="M4.5 20c.8-3.3 3.3-5 7.5-5s6.7 1.7 7.5 5" /></Icon>; }
export function BookIcon({ className, ...props }: IconProps = {}) { return <Icon className={className} {...props}><path d="M4 5.5c2.8-.8 5.2-.3 8 1.5v12c-2.8-1.8-5.2-2.3-8-1.5zM20 5.5c-2.8-.8-5.2-.3-8 1.5v12c2.8-1.8 5.2-2.3 8-1.5z" /></Icon>; }
export function MenuIcon() { return <svg {...navigationIconProps}><path d="M4 6h16M4 12h16M4 18h16" /></svg>; }
export function EyeIcon() { return <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12Z" /><circle cx="12" cy="12" r="3" /></svg>; }
export function EyeOffIcon() { return <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M9.88 9.88A3 3 0 0 0 12 15a3 3 0 0 0 2.12-.88M6.6 6.6C4.4 8 2.25 12 2.25 12s3.75 6.75 9.75 6.75c1.86 0 3.5-.46 4.9-1.2M10.6 5.4C11.05 5.32 11.52 5.25 12 5.25 18 5.25 21.75 12 21.75 12a18.7 18.7 0 0 1-2.2 3.2" /></svg>; }
export function SearchIcon({ className, ...props }: IconProps = {}) { return <svg {...navigationIconProps} className={className} {...props}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></svg>; }
export function FilterIcon({ className, ...props }: IconProps = {}) { return <svg {...navigationIconProps} className={className} {...props}><path d="M4 6h16M7 12h10M10 18h4" /><circle cx="8" cy="6" r="1.5" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="1.5" fill="currentColor" stroke="none" /><circle cx="12" cy="18" r="1.5" fill="currentColor" stroke="none" /></svg>; }
export function PlusIcon({ className, ...props }: IconProps = {}) { return <svg {...navigationIconProps} className={className} {...props}><circle cx="12" cy="12" r="8.5" /><path d="M12 8v8M8 12h8" /></svg>; }
export function ImageIcon({ className, ...props }: IconProps = {}) { return <svg {...navigationIconProps} className={className} width="25" height="25" {...props}><rect x="4" y="4" width="16" height="16" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="m5 17 4-4 3 3 2-2 5 4" /></svg>; }
export function LevelIcon({ className, ...props }: IconProps = {}) { return <svg {...navigationIconProps} className={className} {...props}><path d="M5 19V9M12 19V5M19 19v-7" /></svg>; }
export function ChartIcon() { return <Icon><path d="M5 20v-5M10 20V9M15 20V4M20 20v-8" /></Icon>; }
export function PeopleIcon() { return <Icon><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 2.5-5 6-5s6 2 6 5M17 11a3 3 0 0 0 0-6M17 15c2.5.1 4 1.8 4 4" /></Icon>; }
export function CalendarIcon() { return <Icon><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></Icon>; }
export function GearIcon() { return <Icon><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.5V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.5h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V5h2.5v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.5h-.2a1.7 1.7 0 0 0-1.6 1z" /></Icon>; }
export function FlagIcon() { return <Icon><path d="M5 21V4M5 5c5-3 9 3 14 0v9c-5 3-9-3-14 0" /></Icon>; }
export function PlayIcon() { return <Icon><circle cx="12" cy="12" r="9" /><path d="m10 8 5 4-5 4z" /></Icon>; }
export function AddPersonIcon() { return <Icon><circle cx="9" cy="8" r="3.5" /><path d="M3 20c.5-3.4 2.5-5 6-5s5.5 1.6 6 5M18 8v6M15 11h6" /></Icon>; }
export function NoteIcon({ className, ...props }: IconProps = {}) { return <Icon className={className} {...props}><path d="M6 3h10l3 3v15H6zM9 11h6M9 15h6" /></Icon>; }
export function PenIcon() { return <Icon className="text-slate-400"><path d="m4 20 4.2-1 10.5-10.5a2.1 2.1 0 0 0-3-3L5.2 16zM14.5 7.5l2 2" /></Icon>; }
export function MountainIcon() { return <Icon className="text-slate-400"><path d="m3 19 6-9 3 4 3-5 6 10zM5 19h15" /></Icon>; }
export function MailIcon() { return <Icon className="text-slate-400"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></Icon>; }
export function LinkIcon() { return <Icon className="text-slate-400"><path d="m9 15 6-6M7 17l-2 2a3 3 0 0 1-4-4l3-3a3 3 0 0 1 4 0M17 7l2-2a3 3 0 0 1 4 4l-3 3a3 3 0 0 1-4 0" /></Icon>; }
export function ChevronIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute right-4 text-slate-400"><path d="m6 9 6 6 6-6" /></svg>; }
