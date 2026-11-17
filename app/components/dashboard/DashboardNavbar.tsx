"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookIcon, GridIcon, MenuIcon, SwordsIcon, UserIcon } from "@/components/icons";

const navItems = [
  { label: "Painel", href: "/dashboard", icon: <GridIcon /> },
  { label: "Campanhas", href: "/dashboard/campaigns", icon: <SwordsIcon /> },
  { label: "Personagens", href: "/dashboard/characters", icon: <UserIcon /> },
  { label: "Diário", href: "/dashboard/journal", icon: <BookIcon /> },
  { label: "Mais", href: "/dashboard/more", icon: <MenuIcon /> },
];

export default function DashboardNavbar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-500/60 bg-[#14222e] px-5 pb-5 pt-3 sm:static sm:mx-auto sm:mt-8 sm:max-w-5xl sm:rounded-xl sm:border sm:px-8 sm:py-3"
      aria-label="Navegação principal"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex w-16 flex-col items-center gap-1 text-[10px] transition ${active ? "font-semibold text-[#f05245]" : "text-slate-500 hover:text-slate-300"}`}
              aria-current={active ? "page" : undefined}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/* const iconProps = {
  width: 21,
  height: 21,
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function GridIcon() { return <svg {...iconProps}><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></svg>; }
function SwordsIcon() { return <svg {...iconProps}><path d="m5 5 14 14M19 5 5 19M7 7l3 3M17 7l-3 3" /></svg>; }
function UserIcon() { return <svg {...iconProps}><circle cx="12" cy="8" r="3.5" /><path d="M4.5 20c.8-3.3 3.3-5 7.5-5s6.7 1.7 7.5 5" /></svg>; }
function BookIcon() { return <svg {...iconProps}><path d="M4 5.5c2.8-.8 5.2-.3 8 1.5v12c-2.8-1.8-5.2-2.3-8-1.5zM20 5.5c-2.8-.8-5.2-.3-8 1.5v12c2.8-1.8 5.2-2.3 8-1.5z" /></svg>; }
function MenuIcon() { return <svg {...iconProps}><path d="M4 6h16M4 12h16M4 18h16" /></svg>; } */
