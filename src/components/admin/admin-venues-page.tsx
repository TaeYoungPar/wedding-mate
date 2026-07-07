"use client";

import Link from "next/link";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import { AdminVenueForm } from "@/components/admin/admin-venue-form";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EmptyState } from "@/components/common/empty-state";
import { useToast } from "@/components/common/toast-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminVenues,
  useDeleteAdminVenue,
  useUpdateAdminVenue,
} from "@/features/admin/hooks/use-admin";
import { regions, venueTypes } from "@/features/venues/venue-options";
import { formatKrw, formatKrwShort } from "@/features/venues/venue-utils";
import type { Venue } from "@/types/venue";

const pageSize = 5;
const typeOptions = [
  { label: "전체 타입", value: "all" },
  ...venueTypes.map((type) => ({ label: type, value: type })),
];
const regionOptions = [
  { label: "전체 지역", value: "all" },
  ...regions.map((region) => ({ label: region, value: region })),
];

export function AdminVenuesPage() {
  const { toast } = useToast();
  const venuesQuery = useAdminVenues();
  const updateVenue = useUpdateAdminVenue();
  const deleteVenue = useDeleteAdminVenue();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [region, setRegion] = useState("all");
  const [page, setPage] = useState(1);
  const [editingVenue, setEditingVenue] = useState<Venue | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Venue | null>(null);

  const filteredVenues = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return (venuesQuery.data ?? []).filter((venue) => {
      if (type !== "all" && venue.type !== type) {
        return false;
      }

      if (region !== "all" && venue.region !== region) {
        return false;
      }

      if (!keyword) {
        return true;
      }

      return `${venue.name} ${venue.address} ${venue.city}`.toLowerCase().includes(keyword);
    });
  }, [region, search, type, venuesQuery.data]);

  const pageCount = Math.max(1, Math.ceil(filteredVenues.length / pageSize));
  const visibleVenues = filteredVenues.slice((page - 1) * pageSize, page * pageSize);

  const resetPage = () => setPage(1);

  if (venuesQuery.isLoading) {
    return <AdminTableSkeleton />;
  }

  if (venuesQuery.isError) {
    return (
      <div className="container pb-10">
        <EmptyState
          actionLabel="다시 시도"
          description="장소 목록을 불러오지 못했습니다."
          onAction={() => {
            void venuesQuery.refetch();
          }}
          title="장소 관리 데이터를 불러오지 못했어요"
        />
      </div>
    );
  }

  return (
    <div className="container pb-10">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-rosewood-700">Admin Venues</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">장소 관리</h1>
        </div>
        <Button asChild>
          <Link href="/admin/venues/new">
            <Plus className="size-4" />
            장소 등록
          </Link>
        </Button>
      </div>

      {editingVenue ? (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">장소 수정</CardTitle>
          </CardHeader>
          <CardContent>
            <AdminVenueForm
              defaultVenue={editingVenue}
              isSubmitting={updateVenue.isPending}
              onCancel={() => setEditingVenue(null)}
              onSubmit={(input) => {
                updateVenue.mutate(
                  { input, venueId: editingVenue.id },
                  {
                    onError: () =>
                      toast({
                        title: "장소 수정 실패",
                        description: "잠시 후 다시 시도해주세요.",
                        variant: "error",
                      }),
                    onSuccess: () => {
                      toast({ title: "장소를 수정했습니다.", variant: "success" });
                      setEditingVenue(null);
                    },
                  },
                );
              }}
              submitLabel="수정 저장"
            />
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">장소 목록</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 lg:grid-cols-[1fr_180px_180px]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                onChange={(event) => {
                  setSearch(event.target.value);
                  resetPage();
                }}
                placeholder="장소명, 주소 검색"
                value={search}
              />
            </div>
            <Select
              onChange={(event) => {
                setType(event.target.value);
                resetPage();
              }}
              options={typeOptions}
              value={type}
            />
            <Select
              onChange={(event) => {
                setRegion(event.target.value);
                resetPage();
              }}
              options={regionOptions}
              value={region}
            />
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            {filteredVenues.length.toLocaleString()}개 장소
          </div>

          {visibleVenues.length > 0 ? (
            <>
              <div className="mt-4 overflow-x-auto rounded-lg border">
                <table className="w-full min-w-[940px] border-collapse bg-white text-sm">
                  <thead className="bg-muted/70">
                    <tr className="border-b">
                      <th className="px-4 py-3 text-left font-semibold">장소</th>
                      <th className="px-4 py-3 text-left font-semibold">타입/지역</th>
                      <th className="px-4 py-3 text-left font-semibold">인원</th>
                      <th className="px-4 py-3 text-left font-semibold">식대</th>
                      <th className="px-4 py-3 text-left font-semibold">대관료</th>
                      <th className="px-4 py-3 text-left font-semibold">상태</th>
                      <th className="px-4 py-3 text-right font-semibold">관리</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleVenues.map((venue) => (
                      <tr className="border-b last:border-b-0" key={venue.id}>
                        <td className="px-4 py-3">
                          <p className="font-semibold">{venue.name}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{venue.address}</p>
                        </td>
                        <td className="px-4 py-3">
                          {venue.type}
                          <p className="mt-1 text-xs text-muted-foreground">
                            {venue.region} {venue.city}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          {venue.minGuest.toLocaleString()}-{venue.maxGuest.toLocaleString()}명
                        </td>
                        <td className="px-4 py-3">{formatKrw(venue.mealPrice)}</td>
                        <td className="px-4 py-3">{formatKrwShort(venue.rentalFee)}</td>
                        <td className="px-4 py-3">
                          <span className="rounded-md bg-muted px-2 py-1 text-xs font-semibold">
                            {venue.isPublished ? "공개" : "비공개"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-2">
                            <Button onClick={() => setEditingVenue(venue)} size="sm" variant="outline">
                              <Pencil className="size-4" />
                              수정
                            </Button>
                            <Button onClick={() => setDeleteTarget(venue)} size="sm" variant="destructive">
                              <Trash2 className="size-4" />
                              삭제
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination page={page} pageCount={pageCount} setPage={setPage} />
            </>
          ) : (
            <EmptyState
              description="검색어나 필터를 바꾸면 장소가 표시될 수 있습니다."
              title="조건에 맞는 장소가 없어요"
            />
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        description={deleteTarget ? `${deleteTarget.name} 장소를 삭제합니다. 삭제 후에는 목록에서 사라집니다.` : ""}
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          deleteVenue.mutate(deleteTarget.id, {
            onError: () =>
              toast({
                title: "장소 삭제 실패",
                description: "잠시 후 다시 시도해주세요.",
                variant: "error",
              }),
            onSuccess: () => {
              toast({ title: "장소를 삭제했습니다.", variant: "success" });
              setDeleteTarget(null);
            },
          });
        }}
        title="장소를 삭제할까요?"
      />
    </div>
  );
}

function Pagination({ page, pageCount, setPage }: { page: number; pageCount: number; setPage: (page: number) => void }) {
  return (
    <div className="mt-4 flex items-center justify-end gap-2">
      <Button disabled={page <= 1} onClick={() => setPage(page - 1)} variant="outline">
        이전
      </Button>
      <span className="text-sm text-muted-foreground">
        {page} / {pageCount}
      </span>
      <Button disabled={page >= pageCount} onClick={() => setPage(page + 1)} variant="outline">
        다음
      </Button>
    </div>
  );
}

function AdminTableSkeleton() {
  return (
    <div className="container pb-10">
      <Skeleton className="h-10 w-56" />
      <Skeleton className="mt-5 h-[520px] rounded-lg" />
    </div>
  );
}
