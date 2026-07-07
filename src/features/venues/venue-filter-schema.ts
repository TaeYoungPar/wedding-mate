import { z } from "zod";

import type { SelectOption } from "@/components/ui/select";

export const guestOptions = [
  { label: "전체 하객 수", value: "all" },
  { label: "50명", value: "50" },
  { label: "100명", value: "100" },
  { label: "150명", value: "150" },
  { label: "200명", value: "200" },
  { label: "300명", value: "300" },
  { label: "500명", value: "500" },
] satisfies SelectOption[];

export const mealPriceOptions = [
  { label: "전체 식대", value: "all" },
  { label: "7만원 이하", value: "under70000" },
  { label: "7-9만원", value: "70000_90000" },
  { label: "9-11만원", value: "90000_110000" },
  { label: "11만원 이상", value: "over110000" },
] satisfies SelectOption[];

export const rentalFeeOptions = [
  { label: "전체 대관료", value: "all" },
  { label: "무료", value: "free" },
  { label: "200만원 이하", value: "under2000000" },
  { label: "200-500만원", value: "2000000_5000000" },
  { label: "500만원 이상", value: "over5000000" },
] satisfies SelectOption[];

export const sortOptions = [
  { label: "최신순", value: "latest" },
  { label: "가격 낮은순", value: "mealPriceAsc" },
  { label: "찜 많은순", value: "likeDesc" },
] satisfies SelectOption[];

const guestValues = guestOptions.map((option) => option.value) as [
  string,
  ...string[],
];
const mealPriceValues = mealPriceOptions.map((option) => option.value) as [
  string,
  ...string[],
];
const rentalFeeValues = rentalFeeOptions.map((option) => option.value) as [
  string,
  ...string[],
];
const sortValues = sortOptions.map((option) => option.value) as [
  string,
  ...string[],
];

export const venueFilterSchema = z.object({
  region: z.string().default("all"),
  type: z.string().default("all"),
  guest: z.enum(guestValues).default("all"),
  mealPrice: z.enum(mealPriceValues).default("all"),
  rentalFee: z.enum(rentalFeeValues).default("all"),
  sort: z.enum(sortValues).default("latest"),
});

export type VenueFilterValues = z.infer<typeof venueFilterSchema>;

export const defaultVenueFilters: VenueFilterValues = {
  region: "all",
  type: "all",
  guest: "all",
  mealPrice: "all",
  rentalFee: "all",
  sort: "latest",
};

export function parseVenueFilters(
  searchParams: URLSearchParams | ReadonlyURLSearchParamsLike,
): VenueFilterValues {
  const parsed = venueFilterSchema.safeParse({
    region: searchParams.get("region") ?? defaultVenueFilters.region,
    type: searchParams.get("type") ?? defaultVenueFilters.type,
    guest:
      searchParams.get("guest") ??
      searchParams.get("guests") ??
      defaultVenueFilters.guest,
    mealPrice:
      searchParams.get("mealPrice") ??
      searchParams.get("meal") ??
      defaultVenueFilters.mealPrice,
    rentalFee:
      searchParams.get("rentalFee") ??
      searchParams.get("rental") ??
      defaultVenueFilters.rentalFee,
    sort: normalizeSort(searchParams.get("sort")) ?? defaultVenueFilters.sort,
  });

  return parsed.success ? parsed.data : defaultVenueFilters;
}

function normalizeSort(value: string | null) {
  if (value === "meal_price_asc") {
    return "mealPriceAsc";
  }

  if (value === "likes_desc") {
    return "likeDesc";
  }

  return value;
}

type ReadonlyURLSearchParamsLike = {
  get: (name: string) => string | null;
};
