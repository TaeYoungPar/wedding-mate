import type { Metadata } from "next";

import { AdminPostsPage } from "@/components/admin/admin-posts-page";

export const metadata: Metadata = {
  title: "글 관리 | Wedding Mate",
  description: "커뮤니티 글과 신고 내역을 관리합니다.",
};

export default function AdminPostsRoute() {
  return <AdminPostsPage />;
}
