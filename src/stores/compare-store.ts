import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Venue } from "@/types/venue";

export type AddVenueResult = "added" | "exists" | "full";

type CompareState = {
  venues: Venue[];
  addVenue: (venue: Venue) => AddVenueResult;
  removeVenue: (venueId: number) => void;
  clear: () => void;
  isCompared: (venueId: number) => boolean;
};

export const maxCompareCount = 3;

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      venues: [],
      addVenue: (venue) => {
        const currentVenues = get().venues;

        if (currentVenues.some((item) => item.id === venue.id)) {
          return "exists";
        }

        if (currentVenues.length >= maxCompareCount) {
          return "full";
        }

        set({ venues: [...currentVenues, venue] });
        return "added";
      },
      removeVenue: (venueId) => {
        set((state) => ({
          venues: state.venues.filter((venue) => venue.id !== venueId),
        }));
      },
      clear: () => {
        set({ venues: [] });
      },
      isCompared: (venueId) => {
        return get().venues.some((venue) => venue.id === venueId);
      },
    }),
    {
      name: "wedding-mate-compare",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
