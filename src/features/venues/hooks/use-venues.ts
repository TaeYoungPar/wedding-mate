import { useQuery } from "@tanstack/react-query";

import { getAllVenues, getVenueById } from "@/features/venues/venue-repository";
import { filterAndSortVenues } from "@/features/venues/venue-utils";
import type { VenueFilterValues } from "@/features/venues/venue-filter-schema";

async function getVenues(filters: VenueFilterValues) {
  const venues = await getAllVenues();
  return filterAndSortVenues(venues, filters);
}

export function useVenues(filters: VenueFilterValues) {
  return useQuery({
    queryKey: ["venues", filters],
    queryFn: () => getVenues(filters),
  });
}

export function useVenue(venueId: number) {
  return useQuery({
    queryKey: ["venues", venueId],
    queryFn: () => getVenueById(venueId),
  });
}
