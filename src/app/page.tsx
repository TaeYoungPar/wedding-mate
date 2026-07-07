import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, MessageCircle, Search } from "lucide-react";

import { CommunityPostCard } from "@/components/community/community-post-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { VenueCard } from "@/components/venue/venue-card";
import { latestCommunityPosts } from "@/features/community/data/mock-posts";
import { getFeaturedVenues } from "@/features/venues/data/mock-venues";

const smallWeddingHref = `/venues?type=${encodeURIComponent("스몰웨딩")}`;
const weddingHallHref = `/venues?type=${encodeURIComponent("일반 웨딩홀")}`;

export default function HomePage() {
  const featuredVenues = getFeaturedVenues(3);
  const latestPosts = latestCommunityPosts.slice(0, 3);

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden border-b border-border bg-[#fff8ed]">
        <div className="container grid gap-8 py-8 md:grid-cols-[1fr_0.9fr] md:items-center md:py-12 lg:py-16">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold text-rosewood-700">
              Wedding Mate
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-normal text-foreground md:text-5xl">
              결혼 준비의 선택지를
              <span className="block text-rosewood-700">함께 비교하고 나누는 곳</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
              웨딩홀과 스몰웨딩 장소를 조건별로 탐색하고, 예비부부들의 실제 고민과 상담 후기를 한 흐름에서 확인하세요.
            </p>

            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
              <Button asChild size="lg">
                <Link href={weddingHallHref}>
                  <Search className="size-4" />
                  웨딩홀 찾기
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href={smallWeddingHref}>
                  <Heart className="size-4" />
                  스몰웨딩 장소
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/community">
                  <MessageCircle className="size-4" />
                  커뮤니티
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[310px] overflow-hidden rounded-lg shadow-soft md:min-h-[430px]">
            <Image
              alt="밝은 웨딩 리셉션 테이블"
              className="absolute inset-0 size-full object-cover"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=82"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["42곳", "큐레이션 장소"],
                  ["7개", "커뮤니티 카테고리"],
                  ["3곳", "비교함 저장"],
                ].map(([value, label]) => (
                  <div
                    className="rounded-md border border-white/25 bg-white/16 p-3 backdrop-blur"
                    key={label}
                  >
                    <p className="text-lg font-semibold">{value}</p>
                    <p className="mt-1 text-xs text-white/82">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10 md:py-14">
        <SectionHeading
          action={
            <Button asChild variant="ghost">
              <Link href="/venues">
                전체 보기
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
          eyebrow="Featured Venues"
          title="인기 웨딩홀/스몰웨딩 장소"
        />

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {featuredVenues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-white/68">
        <div className="container py-10 md:py-14">
          <SectionHeading
            action={
              <Button asChild variant="ghost">
                <Link href="/community">
                  커뮤니티 보기
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            }
            eyebrow="Community"
            title="최신 커뮤니티 글"
          />

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {latestPosts.map((post) => (
              <CommunityPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
