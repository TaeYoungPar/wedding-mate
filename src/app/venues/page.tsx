import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { VenueExplorer } from "@/components/venue/venue-explorer";

export const metadata: Metadata = {
  title: "장소 찾기 | Wedding Mate",
  description: "웨딩홀과 스몰웨딩 장소를 조건별로 탐색합니다.",
};

export default function VenuesPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white">
        <div className="container py-8 md:py-10">
          <p className="text-sm font-semibold text-rosewood-700">Venue Search</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal md:text-4xl">
            조건에 맞는 웨딩 장소 찾기
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">
            지역, 결혼 형태, 하객 수, 식대와 대관료 기준으로 장소를 좁혀보세요.
          </p>
        </div>
      </section>

      <Suspense fallback={<VenueExplorerFallback />}>
        <VenueExplorer />
      </Suspense>
    </div>
  );
}

function VenueExplorerFallback() {
  return (
    <section className="container grid gap-6 py-6 lg:grid-cols-[280px_1fr] lg:py-8">
      <Skeleton className="h-[360px] rounded-lg" />
      <div>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-3 h-4 w-72" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton className="aspect-[4/3] rounded-lg" key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
