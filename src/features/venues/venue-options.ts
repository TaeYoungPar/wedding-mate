import type { VenueType } from "@/types/venue";

export const regions = ["서울", "경기", "부산", "제주"] as const;

export const venueTypes = [
  "일반 웨딩홀",
  "스몰웨딩",
  "레스토랑",
  "야외",
  "한옥",
  "호텔",
] as const satisfies readonly VenueType[];
