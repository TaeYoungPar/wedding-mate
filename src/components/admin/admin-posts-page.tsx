"use client";

import Link from "next/link";
import { EyeOff, Search, Trash2, Undo2 } from "lucide-react";
import { useMemo, useState } from "react";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EmptyState } from "@/components/common/empty-state";
import { useToast } from "@/components/common/toast-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAdminCommunityPosts,
  useAdminCommunityReports,
  useDeleteAdminCommunityPost,
  useToggleAdminPostHidden,
} from "@/features/admin/hooks/use-admin";
import type { CommunityPostDetail } from "@/types/community";

const pageSize = 6;
const statusOptions = [
  { label: "전체 상태", value: "all" },
  { label: "공개", value: "visible" },
  { label: "숨김", value: "hidden" },
  { label: "신고됨", value: "reported" },
];

export function AdminPostsPage() {
  const { toast } = useToast();
  const postsQuery = useAdminCommunityPosts();
  const reportsQuery = useAdminCommunityReports();
  const toggleHidden = useToggleAdminPostHidden();
  const deletePost = useDeleteAdminCommunityPost();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<CommunityPostDetail | null>(null);

  const reportedPostIds = useMemo(() => {
    return new Set(
      (reportsQuery.data ?? [])
        .filter((report) => report.status === "pending" && report.targetType === "post")
        .map((report) => report.targetId),
    );
  }, [reportsQuery.data]);

  const reportCountByTarget = useMemo(() => {
    const map = new Map<number, number>();

    (reportsQuery.data ?? [])
      .filter((report) => report.status === "pending" && report.targetType === "post")
      .forEach((report) => map.set(report.targetId, (map.get(report.targetId) ?? 0) + 1));

    return map;
  }, [reportsQuery.data]);

  const filteredPosts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return (postsQuery.data ?? []).filter((post) => {
      if (status === "hidden" && !post.isHidden) {
        return false;
      }

      if (status === "visible" && post.isHidden) {
        return false;
      }

      if (status === "reported" && !reportedPostIds.has(post.id)) {
        return false;
      }

      if (!keyword) {
        return true;
      }

      return `${post.title} ${post.content} ${post.authorNickname}`.toLowerCase().includes(keyword);
    });
  }, [postsQuery.data, reportedPostIds, search, status]);

  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const visiblePosts = filteredPosts.slice((page - 1) * pageSize, page * pageSize);

  const resetPage = () => setPage(1);

  if (postsQuery.isLoading || reportsQuery.isLoading) {
    return <AdminPostsSkeleton />;
  }

  if (postsQuery.isError || reportsQuery.isError) {
    return (
      <div className="container pb-10">
        <EmptyState
          actionLabel="다시 시도"
          description="커뮤니티 관리 데이터를 불러오지 못했습니다."
          onAction={() => {
            void postsQuery.refetch();
            void reportsQuery.refetch();
          }}
          title="글 관리 데이터를 불러오지 못했어요"
        />
      </div>
    );
  }

  return (
    <div className="container pb-10">
      <div className="mb-5">
        <p className="text-sm font-semibold text-rosewood-700">Admin Posts</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">커뮤니티 글 관리</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">글 목록</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 lg:grid-cols-[1fr_180px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-9"
                  onChange={(event) => {
                    setSearch(event.target.value);
                    resetPage();
                  }}
                  placeholder="제목, 내용, 작성자 검색"
                  value={search}
                />
              </div>
              <Select
                onChange={(event) => {
                  setStatus(event.target.value);
                  resetPage();
                }}
                options={statusOptions}
                value={status}
              />
            </div>

            <div className="mt-4 text-sm text-muted-foreground">
              {filteredPosts.length.toLocaleString()}개 글
            </div>

            {visiblePosts.length > 0 ? (
              <>
                <div className="mt-4 overflow-x-auto rounded-lg border">
                  <table className="w-full min-w-[880px] border-collapse bg-white text-sm">
                    <thead className="bg-muted/70">
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left font-semibold">글</th>
                        <th className="px-4 py-3 text-left font-semibold">카테고리</th>
                        <th className="px-4 py-3 text-left font-semibold">반응</th>
                        <th className="px-4 py-3 text-left font-semibold">신고</th>
                        <th className="px-4 py-3 text-left font-semibold">상태</th>
                        <th className="px-4 py-3 text-right font-semibold">관리</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visiblePosts.map((post) => (
                        <tr className="border-b last:border-b-0" key={post.id}>
                          <td className="px-4 py-3">
                            <Link className="font-semibold hover:underline" href={`/community/${post.id}`}>
                              {post.title}
                            </Link>
                            <p className="mt-1 text-xs text-muted-foreground">{post.authorNickname}</p>
                          </td>
                          <td className="px-4 py-3">{post.category}</td>
                          <td className="px-4 py-3">
                            조회 {post.viewCount.toLocaleString()} · 좋아요 {post.likeCount.toLocaleString()} · 댓글 {post.commentCount.toLocaleString()}
                          </td>
                          <td className="px-4 py-3">
                            {(reportCountByTarget.get(post.id) ?? 0).toLocaleString()}건
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-md bg-muted px-2 py-1 text-xs font-semibold">
                              {post.isHidden ? "숨김" : "공개"}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <Button
                                onClick={() => {
                                  toggleHidden.mutate(
                                    { isHidden: !post.isHidden, postId: post.id },
                                    {
                                      onError: () =>
                                        toast({
                                          title: "상태 변경 실패",
                                          description: "잠시 후 다시 시도해주세요.",
                                          variant: "error",
                                        }),
                                      onSuccess: () =>
                                        toast({
                                          title: post.isHidden ? "글을 공개했습니다." : "글을 숨겼습니다.",
                                          variant: "success",
                                        }),
                                    },
                                  );
                                }}
                                size="sm"
                                variant="outline"
                              >
                                {post.isHidden ? <Undo2 className="size-4" /> : <EyeOff className="size-4" />}
                                {post.isHidden ? "공개" : "숨김"}
                              </Button>
                              <Button onClick={() => setDeleteTarget(post)} size="sm" variant="destructive">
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
                description="검색어나 상태 필터를 바꾸면 글이 표시될 수 있습니다."
                title="조건에 맞는 글이 없어요"
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">신고 목록</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {(reportsQuery.data ?? []).length > 0 ? (
              (reportsQuery.data ?? []).map((report) => (
                <div className="rounded-lg border p-3" key={report.id}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">
                      {report.targetType === "post" ? "게시글" : "댓글"} #{report.targetId}
                    </p>
                    <span className="rounded-md bg-muted px-2 py-1 text-xs font-semibold">
                      {report.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{report.reason}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">접수된 신고가 없습니다.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog
        description={deleteTarget ? `${deleteTarget.title} 글을 삭제합니다. 댓글과 신고 내역도 함께 정리됩니다.` : ""}
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (!deleteTarget) {
            return;
          }

          deletePost.mutate(deleteTarget.id, {
            onError: () =>
              toast({
                title: "글 삭제 실패",
                description: "잠시 후 다시 시도해주세요.",
                variant: "error",
              }),
            onSuccess: () => {
              toast({ title: "글을 삭제했습니다.", variant: "success" });
              setDeleteTarget(null);
            },
          });
        }}
        title="글을 삭제할까요?"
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

function AdminPostsSkeleton() {
  return (
    <div className="container pb-10">
      <Skeleton className="h-10 w-64" />
      <div className="mt-5 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Skeleton className="h-[560px] rounded-lg" />
        <Skeleton className="h-[420px] rounded-lg" />
      </div>
    </div>
  );
}
