"use client";

import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import { Eye, Heart, MessageCircle, Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { CommunityComments } from "@/components/community/community-comments";
import { CommunityPostForm, normalizePostFormValues } from "@/components/community/community-post-form";
import { CommunityReportButton } from "@/components/community/community-report-button";
import { EmptyState } from "@/components/common/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentUser } from "@/features/auth/current-user";
import {
  useCommunityPost,
  useDeleteCommunityPost,
  useIncrementCommunityPostView,
  useToggleCommunityPostLike,
  useUpdateCommunityPost,
} from "@/features/community/hooks/use-community";

type CommunityPostDetailProps = {
  postId: number;
};

export function CommunityPostDetail({ postId }: CommunityPostDetailProps) {
  const router = useRouter();
  const currentUser = getCurrentUser();
  const [editMode, setEditMode] = useState(false);
  const viewIncrementedRef = useRef(false);
  const postQuery = useCommunityPost(postId);
  const { mutate: incrementView } = useIncrementCommunityPostView(postId);
  const toggleLike = useToggleCommunityPostLike(postId);
  const updatePost = useUpdateCommunityPost();
  const deletePost = useDeleteCommunityPost();

  useEffect(() => {
    if (!postQuery.data || viewIncrementedRef.current) {
      return;
    }

    viewIncrementedRef.current = true;
    incrementView();
  }, [incrementView, postQuery.data]);

  if (postQuery.isLoading) {
    return <PostDetailSkeleton />;
  }

  if (postQuery.isError) {
    return (
      <div className="container py-8 md:py-10">
        <EmptyState
          actionLabel="다시 시도"
          description="게시글을 불러오는 중 문제가 발생했습니다."
          onAction={() => {
            void postQuery.refetch();
          }}
          title="게시글을 불러오지 못했어요"
        />
      </div>
    );
  }

  if (!postQuery.data) {
    return (
      <div className="container py-8 md:py-10">
        <EmptyState
          actionLabel="목록으로 이동"
          description="삭제되었거나 존재하지 않는 커뮤니티 글입니다."
          onAction={() => router.push("/community")}
          title="게시글이 없어요"
        />
      </div>
    );
  }

  const post = postQuery.data;
  const isAuthor = post.userId === currentUser.id;

  return (
    <div className="container max-w-4xl py-8 md:py-10">
      <Button className="mb-4" onClick={() => router.push("/community")} variant="ghost">
        목록으로
      </Button>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{post.category}</Badge>
            <span className="text-sm text-muted-foreground">{post.authorNickname}</span>
          </div>
          <CardTitle className="mt-4 text-2xl leading-tight md:text-3xl">
            {post.title}
          </CardTitle>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>
              {formatDistanceToNow(new Date(post.createdAt), {
                addSuffix: true,
                locale: ko,
              })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="size-4" />
              {post.viewCount.toLocaleString()}
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageCircle className="size-4" />
              {post.commentCount.toLocaleString()}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {editMode ? (
            <CommunityPostForm
              defaultValues={{
                category: post.category,
                content: post.content,
                title: post.title,
              }}
              isSubmitting={updatePost.isPending}
              onCancel={() => setEditMode(false)}
              onSubmit={(values) => {
                updatePost.mutate(
                  {
                    postId: post.id,
                    ...normalizePostFormValues(values),
                  },
                  {
                    onSuccess: () => setEditMode(false),
                  },
                );
              }}
              submitLabel="수정 저장"
            />
          ) : (
            <p className="whitespace-pre-wrap text-base leading-8 text-foreground">
              {post.content}
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              <Button
                disabled={toggleLike.isPending}
                onClick={() => toggleLike.mutate()}
                variant={post.isLikedByMe ? "default" : "outline"}
              >
                <Heart className={post.isLikedByMe ? "size-4 fill-current" : "size-4"} />
                좋아요 {post.likeCount.toLocaleString()}
              </Button>
              <CommunityReportButton targetId={post.id} targetType="post" />
            </div>

            {isAuthor ? (
              <div className="flex gap-2">
                <Button onClick={() => setEditMode(true)} type="button" variant="outline">
                  <Pencil className="size-4" />
                  수정
                </Button>
                <Button
                  disabled={deletePost.isPending}
                  onClick={() => {
                    if (!window.confirm("게시글을 삭제할까요?")) {
                      return;
                    }

                    deletePost.mutate(post.id, {
                      onSuccess: () => router.push("/community"),
                    });
                  }}
                  type="button"
                  variant="destructive"
                >
                  <Trash2 className="size-4" />
                  삭제
                </Button>
              </div>
            ) : null}
          </div>

          {updatePost.isError || deletePost.isError ? (
            <p className="mt-4 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              요청을 처리하지 못했습니다. 잠시 후 다시 시도해주세요.
            </p>
          ) : null}
        </CardContent>
      </Card>

      <div className="mt-6">
        <CommunityComments postId={post.id} />
      </div>
    </div>
  );
}

function PostDetailSkeleton() {
  return (
    <div className="container max-w-4xl py-8 md:py-10">
      <Skeleton className="mb-4 h-10 w-24" />
      <div className="rounded-lg border bg-white p-5">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="mt-5 h-9 w-4/5" />
        <Skeleton className="mt-4 h-4 w-64" />
        <Skeleton className="mt-8 h-4 w-full" />
        <Skeleton className="mt-3 h-4 w-full" />
        <Skeleton className="mt-3 h-4 w-3/4" />
      </div>
      <Skeleton className="mt-6 h-80 rounded-lg" />
    </div>
  );
}
