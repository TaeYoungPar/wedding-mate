"use client";

import Link from "next/link";
import { Building2, Flag, MessageSquareText } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminDashboard } from "@/features/admin/hooks/use-admin";
import { formatKrwShort } from "@/features/venues/venue-utils";

export function AdminDashboard() {
  const dashboardQuery = useAdminDashboard();

  if (dashboardQuery.isLoading) {
    return <AdminDashboardSkeleton />;
  }

  if (dashboardQuery.isError || !dashboardQuery.data) {
    return (
      <div className="container pb-10">
        <EmptyState
          actionLabel="다시 시도"
          description="관리자 대시보드 데이터를 불러오지 못했습니다."
          onAction={() => {
            void dashboardQuery.refetch();
          }}
          title="대시보드를 불러오지 못했어요"
        />
      </div>
    );
  }

  const stats = dashboardQuery.data;

  return (
    <div className="container pb-10">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={<Building2 className="size-5" />} label="전체 장소 수" value={`${stats.totalVenues.toLocaleString()}개`} />
        <StatCard icon={<MessageSquareText className="size-5" />} label="전체 커뮤니티 글 수" value={`${stats.totalPosts.toLocaleString()}개`} />
        <StatCard icon={<Flag className="size-5" />} label="신고된 글 수" value={`${stats.reportedPostCount.toLocaleString()}개`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-xl">최근 등록된 장소</CardTitle>
            <Button asChild variant="ghost">
              <Link href="/admin/venues">관리</Link>
            </Button>
          </CardHeader>
          <CardContent className="grid gap-3">
            {stats.recentVenues.map((venue) => (
              <div className="rounded-lg border p-4" key={venue.id}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">{venue.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {venue.region} {venue.city} · {venue.type}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-rosewood-700">
                    {formatKrwShort(venue.rentalFee)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-xl">최근 작성된 글</CardTitle>
            <Button asChild variant="ghost">
              <Link href="/admin/posts">관리</Link>
            </Button>
          </CardHeader>
          <CardContent className="grid gap-3">
            {stats.recentPosts.map((post) => (
              <div className="rounded-lg border p-4" key={post.id}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="line-clamp-1 font-semibold">{post.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {post.category} · 댓글 {post.commentCount.toLocaleString()}개
                    </p>
                  </div>
                  {post.isHidden ? (
                    <span className="rounded-md bg-muted px-2 py-1 text-xs font-semibold text-muted-foreground">
                      숨김
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 pt-5">
        <span className="flex size-11 items-center justify-center rounded-lg bg-rosewood-50 text-rosewood-700">
          {icon}
        </span>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-semibold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function AdminDashboardSkeleton() {
  return (
    <div className="container pb-10">
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton className="h-28 rounded-lg" key={index} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-96 rounded-lg" />
        <Skeleton className="h-96 rounded-lg" />
      </div>
    </div>
  );
}
