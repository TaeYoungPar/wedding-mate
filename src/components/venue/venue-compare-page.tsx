"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatKrw, formatKrwShort } from "@/features/venues/venue-utils";
import { maxCompareCount, useCompareStore } from "@/stores/compare-store";
import type { Venue } from "@/types/venue";

export function VenueComparePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const venues = useCompareStore((state) => state.venues);
  const removeVenue = useCompareStore((state) => state.removeVenue);
  const clear = useCompareStore((state) => state.clear);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rows = useMemo(() => createCompareRows(venues), [venues]);

  if (!mounted) {
    return <CompareSkeleton />;
  }

  if (venues.length === 0) {
    return (
      <div className="container py-8 md:py-10">
        <EmptyState
          actionLabel="장소 찾기"
          description="마음에 드는 장소 상세 페이지에서 비교함에 담으면 한 번에 비교할 수 있습니다."
          onAction={() => router.push("/venues")}
          title="비교할 장소가 없어요"
        />
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-rosewood-700">Compare</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal md:text-4xl">
            장소 비교함
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {venues.length}/{maxCompareCount}개 장소를 비교 중입니다.
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => router.push("/venues")} variant="outline">
            장소 추가
          </Button>
          <Button onClick={clear} variant="secondary">
            전체 비우기
          </Button>
        </div>
      </div>

      <Card className="mt-6 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-xl">핵심 조건 비교</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full min-w-[720px] border-collapse bg-white text-sm">
              <thead>
                <tr className="border-b bg-muted/70">
                  <th className="w-36 px-4 py-3 text-left font-semibold">항목</th>
                  {venues.map((venue) => (
                    <th className="min-w-44 px-4 py-3 text-left font-semibold" key={venue.id}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p>{venue.name}</p>
                          <p className="mt-1 text-xs font-normal text-muted-foreground">
                            {venue.region} {venue.city}
                          </p>
                        </div>
                        <Button
                          aria-label={`${venue.name} 비교함에서 제거`}
                          onClick={() => removeVenue(venue.id)}
                          size="icon"
                          variant="ghost"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr className="border-b last:border-b-0" key={row.label}>
                    <th className="bg-muted/40 px-4 py-3 text-left font-medium text-muted-foreground">
                      {row.label}
                    </th>
                    {row.values.map((value) => (
                      <td className="px-4 py-3 font-medium" key={value.key}>
                        {value.value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function createCompareRows(venues: Venue[]) {
  return [
    {
      label: "타입",
      values: venues.map((venue) => ({ key: venue.id, value: venue.type })),
    },
    {
      label: "식대",
      values: venues.map((venue) => ({ key: venue.id, value: formatKrw(venue.mealPrice) })),
    },
    {
      label: "대관료",
      values: venues.map((venue) => ({ key: venue.id, value: formatKrwShort(venue.rentalFee) })),
    },
    {
      label: "보증인원",
      values: venues.map((venue) => ({ key: venue.id, value: `${venue.minGuarantee.toLocaleString()}명` })),
    },
    {
      label: "수용인원",
      values: venues.map((venue) => ({ key: venue.id, value: `${venue.minGuest.toLocaleString()}명 - ${venue.maxGuest.toLocaleString()}명` })),
    },
    {
      label: "주차",
      values: venues.map((venue) => ({ key: venue.id, value: venue.parking })),
    },
  ];
}

function CompareSkeleton() {
  return (
    <div className="container py-8 md:py-10">
      <Skeleton className="h-10 w-56" />
      <Skeleton className="mt-3 h-4 w-72" />
      <Skeleton className="mt-6 h-[420px] rounded-lg" />
    </div>
  );
}
