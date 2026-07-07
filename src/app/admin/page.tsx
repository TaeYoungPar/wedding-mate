import type { Metadata } from "next";

import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "관리자 | Wedding Mate",
  description: "Wedding Mate 관리자 대시보드입니다.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
