import type { Metadata } from "next";

import { AdminVenuesPage } from "@/components/admin/admin-venues-page";

export const metadata: Metadata = {
  title: "장소 관리 | Wedding Mate",
  description: "Wedding Mate 장소 데이터를 관리합니다.",
};

export default function AdminVenuesRoute() {
  return <AdminVenuesPage />;
}
