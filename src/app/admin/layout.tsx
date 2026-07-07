import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard } from "lucide-react";

import { requireAdmin } from "@/features/auth/current-user";

const adminNavItems = [
  { href: "/admin", label: "대시보드" },
  { href: "/admin/venues", label: "장소 관리" },
  { href: "/admin/posts", label: "글 관리" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = requireAdmin();

  if (!admin) {
    redirect("/");
  }

  return (
    <div className="border-t border-border bg-white/60">
      <div className="container py-5">
        <div className="flex flex-col gap-4 rounded-lg border bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-foreground text-background">
              <LayoutDashboard className="size-5" />
            </span>
            <div>
              <p className="font-semibold">Wedding Mate Admin</p>
              <p className="text-sm text-muted-foreground">{admin.nickname} 관리자 계정</p>
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto">
            {adminNavItems.map((item) => (
              <Link
                className="shrink-0 rounded-lg border px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      {children}
    </div>
  );
}
