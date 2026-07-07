"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { EmptyState } from "@/components/common/empty-state";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { VenueCard } from "@/components/venue/venue-card";
import { VenueFilterPanel } from "@/components/venue/venue-filter-panel";
import { useVenues } from "@/features/venues/hooks/use-venues";
import {
  defaultVenueFilters,
  parseVenueFilters,
  type VenueFilterValues,
} from "@/features/venues/venue-filter-schema";

export function VenueExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(
    () => parseVenueFilters(searchParams),
    [searchParams],
  );

  const venuesQuery = useVenues(filters);

  const updateFilters = (nextFilters: VenueFilterValues) => {
    const params = new URLSearchParams();

    Object.entries(nextFilters).forEach(([key, value]) => {
      const defaultValue =
        defaultVenueFilters[key as keyof VenueFilterValues];

      if (value !== defaultValue) {
        params.set(key, value);
      }
    });

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  const resetFilters = () => {
    router.push(pathname);
  };

  return (
    <section className="container grid gap-6 py-6 lg:grid-cols-[280px_1fr] lg:py-8">
      <VenueFilterPanel
        defaultValues={filters}
        onReset={resetFilters}
        onSubmit={updateFilters}
      />

      <div className="min-w-0">
        <SectionHeading
          action={
            <Button onClick={resetFilters} variant="outline">
              초기화
            </Button>
          }
          description="더미 데이터를 기반으로 필터와 정렬 로직을 먼저 구현했습니다."
          title="장소 목록"
        />

        <div className="mt-4 text-sm text-muted-foreground">
          {venuesQuery.isLoading ? "검색 중" : `${venuesQuery.data?.length ?? 0}개 장소`}
        </div>

        {venuesQuery.isLoading ? (
          <VenueListSkeleton />
        ) : venuesQuery.isError ? (
          <EmptyState
            description="데이터를 불러오는 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요."
            title="장소를 불러오지 못했어요"
          />
        ) : venuesQuery.data && venuesQuery.data.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {venuesQuery.data.map((venue) => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </div>
        ) : (
          <EmptyState
            actionLabel="필터 초기화"
            description="조건을 조금 넓히면 더 많은 장소를 확인할 수 있습니다."
            onAction={resetFilters}
            title="조건에 맞는 장소가 없어요"
          />
        )}
      </div>
    </section>
  );
}

function VenueListSkeleton() {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="rounded-lg border bg-white" key={index}>
          <Skeleton className="aspect-[4/3] w-full rounded-b-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-14" />
              <Skeleton className="h-14" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
