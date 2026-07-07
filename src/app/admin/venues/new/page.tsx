import type { Metadata } from "next";

import { AdminVenueNewPage } from "@/components/admin/admin-venue-new-page";

export const metadata: Metadata = {
  title: "장소 등록 | Wedding Mate",
  description: "새 웨딩 장소를 등록합니다.",
};

export default function AdminVenueNewRoute() {
  return <AdminVenueNewPage />;
}
