import type { Metadata } from "next";
import { Suspense } from "react";

import { CommunityBoard } from "@/components/community/community-board";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "커뮤니티 | Wedding Mate",
  description: "예비부부가 결혼 준비 이야기를 나누는 커뮤니티입니다.",
};

export default function CommunityPage() {
  return (
    <Suspense fallback={<CommunityBoardFallback />}>
      <CommunityBoard />
    </Suspense>
  );
}

function CommunityBoardFallback() {
  return (
    <div className="container py-8 md:py-10">
      <Skeleton className="h-10 w-72" />
      <Skeleton className="mt-3 h-4 w-96 max-w-full" />
      <Skeleton className="mt-6 h-32 rounded-lg" />
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton className="h-52 rounded-lg" key={index} />
        ))}
      </div>
    </div>
  );
}
