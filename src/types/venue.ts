export type VenueType =
  | "일반 웨딩홀"
  | "스몰웨딩"
  | "레스토랑"
  | "야외"
  | "한옥"
  | "호텔";

export type Venue = {
  id: number;
  name: string;
  type: VenueType;
  region: string;
  city: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  minGuest: number;
  maxGuest: number;
  mealPrice: number;
  rentalFee: number;
  minGuarantee: number;
  parking: string;
  mealType: string;
  description: string;
  moodTags: string[];
  imageUrls: string[];
  isPublished: boolean;
  likeCount: number;
  createdAt: string;
};
