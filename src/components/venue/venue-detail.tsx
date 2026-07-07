"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Building2, Car, MapPin, Utensils, Users } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { VenueActionPanel } from "@/components/venue/venue-action-panel";
import { VenueEstimateCalculator } from "@/components/venue/venue-estimate-calculator";
import { useVenue } from "@/features/venues/hooks/use-venues";
import { formatKrw, formatKrwShort } from "@/features/venues/venue-utils";

type VenueDetailProps = {
  venueId: number;
};

export function VenueDetail({ venueId }: VenueDetailProps) {
  const router = useRouter();
  const venueQuery = useVenue(venueId);

  if (venueQuery.isLoading) {
    return <VenueDetailSkeleton />;
  }

  if (venueQuery.isError) {
    return (
      <div className="container py-8">
        <EmptyState
          actionLabel="다시 불러오기"
          description="장소 상세 정보를 불러오는 중 문제가 발생했습니다."
          onAction={() => {
            void venueQuery.refetch();
          }}
          title="상세 정보를 불러오지 못했어요"
        />
      </div>
    );
  }

  if (!venueQuery.data) {
    return (
      <div className="container py-8">
        <EmptyState
          actionLabel="목록으로 이동"
          description="공개 중인 장소 데이터에서 해당 장소를 찾지 못했습니다."
          onAction={() => router.push("/venues")}
          title="장소가 없어요"
        />
      </div>
    );
  }

  const venue = venueQuery.data;
  const coverImage = venue.imageUrls[0];

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-white">
        <div className="container grid gap-6 py-6 lg:grid-cols-[1fr_320px] lg:py-8">
          <div className="min-w-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted md:aspect-[16/7]">
              {coverImage ? (
                <Image
                  alt={`${venue.name} 상세 이미지`}
                  className="size-full object-cover"
                  fill
                  priority
                  sizes="(min-width: 1024px) 760px, 100vw"
                  src={coverImage}
                />
              ) : null}
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap gap-2">
                <Badge variant="rose">{venue.type}</Badge>
                <Badge variant="sage">{venue.region}</Badge>
                {venue.moodTags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-normal md:text-4xl">
                {venue.name}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4" />
                {venue.address}
              </p>
            </div>
          </div>

          <VenueActionPanel venue={venue} />
        </div>
      </section>

      <section className="container grid gap-6 py-6 lg:grid-cols-[1fr_360px] lg:py-8">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">상세 정보</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                <InfoItem icon={<Building2 className="size-4" />} label="장소 타입" value={venue.type} />
                <InfoItem icon={<Users className="size-4" />} label="수용 인원" value={`${venue.minGuest.toLocaleString()}명 - ${venue.maxGuest.toLocaleString()}명`} />
                <InfoItem label="식대" value={formatKrw(venue.mealPrice)} />
                <InfoItem label="대관료" value={formatKrwShort(venue.rentalFee)} />
                <InfoItem label="최소 보증인원" value={`${venue.minGuarantee.toLocaleString()}명`} />
                <InfoItem icon={<Car className="size-4" />} label="주차" value={venue.parking} />
                <InfoItem icon={<Utensils className="size-4" />} label="식사 형태" value={venue.mealType} />
                <InfoItem label="지역" value={`${venue.region} ${venue.city}`} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">장소 소개</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-7 text-muted-foreground">{venue.description}</p>
            </CardContent>
          </Card>
        </div>

        <VenueEstimateCalculator venue={venue} />
      </section>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        {icon}
        {label}
      </p>
      <p className="mt-2 font-semibold leading-6">{value}</p>
    </div>
  );
}

function VenueDetailSkeleton() {
  return (
    <div className="container grid gap-6 py-6 lg:grid-cols-[1fr_320px] lg:py-8">
      <div>
        <Skeleton className="aspect-[16/10] rounded-lg md:aspect-[16/7]" />
        <Skeleton className="mt-6 h-9 w-72" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton className="h-24 rounded-lg" key={index} />
          ))}
        </div>
      </div>
      <Skeleton className="h-48 rounded-lg" />
    </div>
  );
}

