"use client";

import Link from "next/link";
import { Heart, Scale } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { maxCompareCount, useCompareStore } from "@/stores/compare-store";
import type { Venue } from "@/types/venue";

type VenueActionPanelProps = {
  venue: Venue;
};

export function VenueActionPanel({ venue }: VenueActionPanelProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(venue.likeCount);
  const [message, setMessage] = useState<string | null>(null);
  const compareVenues = useCompareStore((state) => state.venues);
  const addVenue = useCompareStore((state) => state.addVenue);
  const isCompared = useMemo(
    () => compareVenues.some((item) => item.id === venue.id),
    [compareVenues, venue.id],
  );

  const toggleLike = () => {
    setLiked((current) => {
      setLikeCount((count) => count + (current ? -1 : 1));
      return !current;
    });
  };

  const addToCompare = () => {
    const result = addVenue(venue);

    if (result === "added") {
      setMessage("비교함에 담았어요.");
      return;
    }

    if (result === "exists") {
      setMessage("이미 비교함에 담긴 장소예요.");
      return;
    }

    setMessage(`비교함은 최대 ${maxCompareCount}개까지 담을 수 있어요.`);
  };

  return (
    <Card>
      <CardContent className="grid gap-3 pt-5">
        <Button
          onClick={toggleLike}
          variant={liked ? "default" : "outline"}
        >
          <Heart className={liked ? "size-4 fill-current" : "size-4"} />
          {liked ? "찜 완료" : "찜하기"}
          <span className="text-xs opacity-80">{likeCount.toLocaleString()}</span>
        </Button>

        <Button
          disabled={isCompared}
          onClick={addToCompare}
          variant="secondary"
        >
          <Scale className="size-4" />
          {isCompared ? "비교함 담김" : "비교함 담기"}
        </Button>

        <Button asChild variant="outline">
          <Link href="/compare">비교함 보기</Link>
        </Button>

        {message ? (
          <p className="rounded-md bg-muted px-3 py-2 text-center text-sm text-muted-foreground">
            {message}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
