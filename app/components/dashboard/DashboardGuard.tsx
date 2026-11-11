"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { authStore } from "@/lib/auth/authStore";

export default function DashboardGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    authStore.hydrate();
    const verifySession = () => {
      if (!authStore.getState().token) {
        router.replace("/auth/signin");
        return;
      }
      setChecked(true);
    };
    verifySession();
    return authStore.subscribe(verifySession);
  }, [router]);

  return checked ? children : null;
}
