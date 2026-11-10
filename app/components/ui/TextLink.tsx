import Link from "next/link";
import type { ComponentProps } from "react";

type TextLinkProps = ComponentProps<typeof Link> & {
  children: React.ReactNode;
};

export function TextLink({ className = "", children, ...props }: TextLinkProps) {
  return (
    <Link
      className={`font-semibold text-[#f05a4a] transition hover:text-[#ff7a6c] ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
