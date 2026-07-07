import Link from "next/link";
import { HeartHandshake } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/features/auth/current-user";

const navItems = [
  { href: "/venues", label: "장소 찾기" },
  { href: "/community", label: "커뮤니티" },
  { href: "/compare", label: "비교함" },
  { href: "/my", label: "마이페이지" },
];

export function SiteHeader() {
  const currentUser = getCurrentUser();
  const visibleNavItems =
    currentUser.role === "admin"
      ? [...navItems, { href: "/admin", label: "관리자" }]
      : navItems;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link className="flex items-center gap-2 font-semibold" href="/">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HeartHandshake className="size-5" />
          </span>
          <span>Wedding Mate</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-muted-foreground md:flex">
          {visibleNavItems.map((item) => (
            <Link className="transition hover:text-foreground" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex" variant="outline">
            <Link href="/sign-in">로그인</Link>
          </Button>
          <Button asChild>
            <Link href="/venues">시작하기</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
