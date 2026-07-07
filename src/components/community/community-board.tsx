"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Pencil, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { CommunityPostCard } from "@/components/community/community-post-card";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useCommunityPosts } from "@/features/community/hooks/use-community";
import { communityCategories, type CommunityCategory, type CommunityPostFilters, type CommunitySort } from "@/types/community";

const categoryOptions = [
  { label: "전체", value: "all" },
  ...communityCategories.map((category) => ({ label: category, value: category })),
];

const sortOptions = [
  { label: "최신순", value: "latest" },
  { label: "인기순", value: "popular" },
];

export function CommunityBoard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
  const [searchValue, setSearchValue] = useState(filters.search);
  const postsQuery = useCommunityPosts(filters);

  const updateFilters = (nextFilters: CommunityPostFilters) => {
    const params = new URLSearchParams();

    if (nextFilters.category !== "all") {
      params.set("category", nextFilters.category);
    }

    if (nextFilters.sort !== "latest") {
      params.set("sort", nextFilters.sort);
    }

    if (nextFilters.search.trim()) {
      params.set("q", nextFilters.search.trim());
    }

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  const resetFilters = () => {
    setSearchValue("");
    router.push(pathname);
  };

  return (
    <div className="container py-8 md:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-rosewood-700">Community</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal md:text-4xl">
            결혼 준비 커뮤니티
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base">
            예비부부의 고민, 상담 후기, 계약 전 체크 포인트를 함께 나눠보세요.
          </p>
        </div>
        <Button asChild className="hidden sm:inline-flex">
          <Link href="/community/new">
            <Pencil className="size-4" />
            글쓰기
          </Link>
        </Button>
      </div>

      <section className="mt-6 rounded-lg border bg-white p-4 shadow-sm">
        <form
          className="grid gap-3 md:grid-cols-[1fr_180px_auto]"
          onSubmit={(event) => {
            event.preventDefault();
            updateFilters({ ...filters, search: searchValue });
          }}
        >
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="제목, 내용, 작성자 검색"
              value={searchValue}
            />
          </div>
          <Select
            aria-label="정렬"
            onChange={(event) =>
              updateFilters({ ...filters, sort: event.target.value as CommunitySort })
            }
            options={sortOptions}
            value={filters.sort}
          />
          <div className="grid grid-cols-2 gap-2 md:flex">
            <Button type="submit">검색</Button>
            <Button onClick={resetFilters} type="button" variant="outline">
              초기화
            </Button>
          </div>
        </form>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {categoryOptions.map((option) => {
            const selected = filters.category === option.value;

            return (
              <Button
                className="shrink-0"
                key={option.value}
                onClick={() =>
                  updateFilters({
                    ...filters,
                    category: option.value as CommunityCategory | "all",
                  })
                }
                size="sm"
                variant={selected ? "default" : "outline"}
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      </section>

      <div className="mt-5 text-sm text-muted-foreground">
        {postsQuery.isLoading ? "글을 불러오는 중" : `${postsQuery.data?.length ?? 0}개 글`}
      </div>

      {postsQuery.isLoading ? (
        <CommunityListSkeleton />
      ) : postsQuery.isError ? (
        <EmptyState
          actionLabel="다시 시도"
          description="커뮤니티 글을 불러오는 중 문제가 발생했습니다."
          onAction={() => {
            void postsQuery.refetch();
          }}
          title="글을 불러오지 못했어요"
        />
      ) : postsQuery.data && postsQuery.data.length > 0 ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {postsQuery.data.map((post) => (
            <CommunityPostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          actionLabel="필터 초기화"
          description="검색어를 바꾸거나 카테고리를 전체로 돌리면 더 많은 글을 볼 수 있습니다."
          onAction={resetFilters}
          title="조건에 맞는 글이 없어요"
        />
      )}

      <Button asChild className="fixed bottom-4 right-4 z-30 rounded-full shadow-soft sm:hidden">
        <Link href="/community/new">
          <Pencil className="size-4" />
          글쓰기
        </Link>
      </Button>
    </div>
  );
}

function parseFilters(searchParams: URLSearchParams | ReadonlyURLSearchParamsLike): CommunityPostFilters {
  const category = searchParams.get("category");
  const sort = searchParams.get("sort");

  return {
    category: isCommunityCategory(category) ? category : "all",
    sort: sort === "popular" ? "popular" : "latest",
    search: searchParams.get("q") ?? "",
  };
}

function isCommunityCategory(value: string | null): value is CommunityCategory {
  return communityCategories.some((category) => category === value);
}

function CommunityListSkeleton() {
  return (
    <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="rounded-lg border bg-white p-5" key={index}>
          <Skeleton className="h-5 w-24" />
          <Skeleton className="mt-4 h-6 w-4/5" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
          <Skeleton className="mt-5 h-4 w-40" />
        </div>
      ))}
    </div>
  );
}

type ReadonlyURLSearchParamsLike = {
  get: (name: string) => string | null;
};
