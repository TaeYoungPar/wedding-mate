import type { Metadata } from "next";

import { CommunityNewPostPage } from "@/components/community/community-new-post-page";

export const metadata: Metadata = {
  title: "글쓰기 | Wedding Mate",
  description: "커뮤니티에 새 글을 작성합니다.",
};

export default function NewCommunityPostPage() {
  return <CommunityNewPostPage />;
}
