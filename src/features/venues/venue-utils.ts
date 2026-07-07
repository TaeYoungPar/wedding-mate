import type { VenueFilterValues } from "@/features/venues/venue-filter-schema";
import type { Venue } from "@/types/venue";

export function formatKrw(value: number): string {
  return new Intl.NumberFormat("ko-KR", {
    currency: "KRW",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value);
}

export function formatKrwShort(value: number): string {
  if (value === 0) {
    return "무료";
  }

  if (value >= 10000) {
    return `${Math.round(value / 10000).toLocaleString()}만원`;
  }

  return formatKrw(value);
}

export function filterAndSortVenues(
  venues: Venue[],
  filters: VenueFilterValues,
): Venue[] {
  const filtered = venues.filter((venue) => {
    if (!venue.isPublished) {
      return false;
    }

    if (filters.region !== "all" && venue.region !== filters.region) {
      return false;
    }

    if (filters.type !== "all" && venue.type !== filters.type) {
      return false;
    }

    return (
      matchesGuestCount(venue, filters.guest) &&
      matchesMealPrice(venue.mealPrice, filters.mealPrice) &&
      matchesRentalFee(venue.rentalFee, filters.rentalFee)
    );
  });

  return filtered.sort((a, b) => {
    switch (filters.sort) {
      case "mealPriceAsc":
        return a.mealPrice + a.rentalFee - (b.mealPrice + b.rentalFee);
      case "likeDesc":
        return b.likeCount - a.likeCount;
      case "latest":
      default:
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  });
}

export function calculateVenueEstimate({
  extraCost,
  guestCount,
  mealPrice,
  rentalFee,
}: {
  guestCount: number;
  mealPrice: number;
  rentalFee: number;
  extraCost: number;
}) {
  const mealTotal = mealPrice * guestCount;
  const total = mealTotal + rentalFee + extraCost;

  return {
    extraCost,
    mealTotal,
    rentalFee,
    total,
  };
}

function matchesGuestCount(venue: Venue, guest: VenueFilterValues["guest"]) {
  if (guest === "all") {
    return true;
  }

  const guestCount = Number(guest);

  return venue.minGuest <= guestCount && venue.maxGuest >= guestCount;
}

function matchesMealPrice(price: number, range: VenueFilterValues["mealPrice"]) {
  switch (range) {
    case "under70000":
      return price <= 70000;
    case "70000_90000":
      return price >= 70000 && price <= 90000;
    case "90000_110000":
      return price >= 90000 && price <= 110000;
    case "over110000":
      return price >= 110000;
    case "all":
    default:
      return true;
  }
}

function matchesRentalFee(price: number, range: VenueFilterValues["rentalFee"]) {
  switch (range) {
    case "free":
      return price === 0;
    case "under2000000":
      return price <= 2000000;
    case "2000000_5000000":
      return price >= 2000000 && price <= 5000000;
    case "over5000000":
      return price >= 5000000;
    case "all":
    default:
      return true;
  }
}
