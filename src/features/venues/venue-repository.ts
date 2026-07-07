import { mockVenues } from "@/features/venues/data/mock-venues";
import type { Venue } from "@/types/venue";

const storageKey = "wedding-mate-venues-v1";
const readDelayMs = 0;
const mutationDelayMs = 60;

type VenueInput = Omit<Venue, "id" | "createdAt" | "likeCount"> & {
  id?: number;
  likeCount?: number;
};

async function wait(delayMs: number) {
  if (delayMs <= 0) {
    return;
  }

  await new Promise((resolve) => setTimeout(resolve, delayMs));
}

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function loadVenuesSync(): Venue[] {
  if (!canUseStorage()) {
    return clone(mockVenues);
  }

  const raw = window.localStorage.getItem(storageKey);

  if (!raw) {
    const initialVenues = clone(mockVenues);
    saveVenuesSync(initialVenues);
    return initialVenues;
  }

  try {
    const parsed = JSON.parse(raw) as Venue[];
    return Array.isArray(parsed) ? parsed : clone(mockVenues);
  } catch {
    const initialVenues = clone(mockVenues);
    saveVenuesSync(initialVenues);
    return initialVenues;
  }
}

function saveVenuesSync(venues: Venue[]) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(storageKey, JSON.stringify(venues));
}

function nextId(venues: Venue[]) {
  return venues.reduce((maxId, venue) => Math.max(maxId, venue.id), 0) + 1;
}

export async function getAllVenues(): Promise<Venue[]> {
  await wait(readDelayMs);
  return loadVenuesSync().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function getVenueById(venueId: number): Promise<Venue | null> {
  await wait(readDelayMs);
  return loadVenuesSync().find((venue) => venue.id === venueId) ?? null;
}

export async function createVenue(input: VenueInput): Promise<Venue> {
  await wait(mutationDelayMs);

  const venues = loadVenuesSync();
  const venue: Venue = {
    ...input,
    id: nextId(venues),
    likeCount: input.likeCount ?? 0,
    createdAt: new Date().toISOString(),
  };

  saveVenuesSync([venue, ...venues]);
  return venue;
}

export async function updateVenue(venueId: number, input: VenueInput): Promise<Venue> {
  await wait(mutationDelayMs);

  const venues = loadVenuesSync();
  const currentVenue = venues.find((venue) => venue.id === venueId);

  if (!currentVenue) {
    throw new Error("장소를 찾을 수 없습니다.");
  }

  const updatedVenue: Venue = {
    ...currentVenue,
    ...input,
    id: venueId,
    likeCount: input.likeCount ?? currentVenue.likeCount,
    createdAt: currentVenue.createdAt,
  };

  saveVenuesSync(venues.map((venue) => (venue.id === venueId ? updatedVenue : venue)));
  return updatedVenue;
}

export async function deleteVenue(venueId: number): Promise<void> {
  await wait(mutationDelayMs);

  const venues = loadVenuesSync();
  const exists = venues.some((venue) => venue.id === venueId);

  if (!exists) {
    throw new Error("장소를 찾을 수 없습니다.");
  }

  saveVenuesSync(venues.filter((venue) => venue.id !== venueId));
}

export type { VenueInput };
