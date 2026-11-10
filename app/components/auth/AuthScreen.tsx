import type { ReactNode } from "react";

type AuthScreenProps = {
  children: ReactNode;
  footer: ReactNode;
  showBrand?: boolean;
  brand?: ReactNode;
};

export function AuthScreen({
  children,
  footer,
  showBrand = false,
  brand,
}: AuthScreenProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-[#2C3E50] px-6 py-8 text-white">
      <main className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center">
        {showBrand ? brand : null}
        {children}
      </main>
      <footer className="mx-auto w-full max-w-[380px] pb-4 pt-8 text-center text-sm text-slate-300">
        {footer}
      </footer>
    </div>
  );
}
