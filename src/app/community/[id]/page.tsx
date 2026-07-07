import type { Metadata } from "next";

import { CommunityPostDetail } from "@/components/community/community-post-detail";
import { seedCommunityPosts } from "@/features/community/data/mock-posts";

type CommunityPostPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return seedCommunityPosts.map((post) => ({
    id: String(post.id),
  }));
}

export async function generateMetadata({
  params,
}: CommunityPostPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = seedCommunityPosts.find((item) => item.id === Number(id));

  return {
    title: post ? `${post.title} | Wedding Mate` : "커뮤니티 글 | Wedding Mate",
    description: post?.content.slice(0, 120) ?? "커뮤니티 글 상세를 확인합니다.",
  };
}

export default async function CommunityPostPage({ params }: CommunityPostPageProps) {
  const { id } = await params;

  return <CommunityPostDetail postId={Number(id)} />;
}
