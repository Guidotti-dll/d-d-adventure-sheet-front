import type { ReactNode } from "react";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardGuard from "@/components/dashboard/DashboardGuard";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#2f4356] pb-24 text-slate-100 sm:pb-8">
      <DashboardGuard>
        <div className="mx-auto min-h-dvh w-full max-w-5xl">{children}</div>
        <DashboardNavbar />
      </DashboardGuard>
    </div>
  );
}
