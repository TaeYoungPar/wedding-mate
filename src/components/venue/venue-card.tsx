import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, MapPin, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatKrw, formatKrwShort } from "@/features/venues/venue-utils";
import type { Venue } from "@/types/venue";

type VenueCardProps = {
  venue: Venue;
};

export function VenueCard({ venue }: VenueCardProps) {
  const coverImage = venue.imageUrls[0];

  return (
    <Card className="h-full overflow-hidden transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {coverImage ? (
          <Image
            alt={`${venue.name} 대표 이미지`}
            className="size-full object-cover"
            fill
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw"
            src={coverImage}
          />
        ) : null}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <Badge variant="rose">{venue.type}</Badge>
          <Badge variant="sage">{venue.region}</Badge>
        </div>
      </div>
      <CardContent className="pt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold leading-6">{venue.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              {venue.city}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md bg-rosewood-50 px-2 py-1 text-xs font-semibold text-rosewood-700">
            <Heart className="size-3.5" />
            {venue.likeCount}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-md bg-muted px-3 py-2">
            <p className="text-xs text-muted-foreground">식대</p>
            <p className="mt-1 font-semibold">{formatKrw(venue.mealPrice)}</p>
          </div>
          <div className="rounded-md bg-muted px-3 py-2">
            <p className="text-xs text-muted-foreground">대관료</p>
            <p className="mt-1 font-semibold">{formatKrwShort(venue.rentalFee)}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Users className="size-4" />
            {venue.minGuest.toLocaleString()}명 - {venue.maxGuest.toLocaleString()}명
          </span>
          <span className="text-border">|</span>
          <span>보증 {venue.minGuarantee.toLocaleString()}명</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {venue.moodTags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <Button asChild className="mt-5 w-full" variant="outline">
          <Link href={`/venues/${venue.id}`}>
            상세 보기
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
