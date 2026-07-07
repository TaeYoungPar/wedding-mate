import type { Metadata } from "next";

import { VenueDetail } from "@/components/venue/venue-detail";
import { mockVenues } from "@/features/venues/data/mock-venues";

type VenueDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return mockVenues.map((venue) => ({
    id: String(venue.id),
  }));
}

export async function generateMetadata({
  params,
}: VenueDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const venue = mockVenues.find((item) => item.id === Number(id));

  return {
    title: venue ? `${venue.name} | Wedding Mate` : "장소 상세 | Wedding Mate",
    description: venue?.description ?? "웨딩 장소 상세 정보를 확인합니다.",
  };
}

export default async function VenueDetailPage({ params }: VenueDetailPageProps) {
  const { id } = await params;

  return <VenueDetail venueId={Number(id)} />;
}
