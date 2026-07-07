import type { Metadata } from "next";

import { VenueComparePage } from "@/components/venue/venue-compare-page";

export const metadata: Metadata = {
  title: "비교함 | Wedding Mate",
  description: "선택한 웨딩 장소를 표로 비교합니다.",
};

export default function ComparePage() {
  return <VenueComparePage />;
}
