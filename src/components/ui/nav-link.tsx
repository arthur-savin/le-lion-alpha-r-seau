import Link from "next/link";
import { cn } from "@/lib/utils";

type NavLinkProps = React.ComponentProps<"a"> & {
  href: string;
};

export function NavLink({ href, className, children, ...props }: NavLinkProps) {
  const isHashLink = href.includes("#");

  if (isHashLink) {
    return (
      <a href={href} className={cn(className)} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(className)} {...props}>
      {children}
    </Link>
  );
}
