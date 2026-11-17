import { DiceIcon } from "@/components/icons";

export function AuthBrand() {
  return (
    <div className="mb-10 flex flex-col items-center text-center">
      <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-[#f05a4a]">
        <DiceIcon />
      </div>
      <h1 className="text-[28px] font-bold leading-none tracking-wide text-white">
        D&D ADVENTURE
      </h1>
      <p className="mt-2 text-xs uppercase tracking-[0.42em] text-slate-400">
        Sheet
      </p>
    </div>
  );
}
/*
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden>
      <rect
        x="8"
        y="8"
        width="18"
        height="18"
        rx="3"
        stroke="#f05a4a"
        strokeWidth="1.8"
      />
      <circle cx="13.2" cy="13.2" r="1.35" fill="#f05a4a" />
      <circle cx="20.8" cy="13.2" r="1.35" fill="#f05a4a" />
      <circle cx="13.2" cy="20.8" r="1.35" fill="#f05a4a" />
      <circle cx="20.8" cy="20.8" r="1.35" fill="#f05a4a" />
    </svg>
  );
*/
