"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import { MessageCircle, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { CommunityReportButton } from "@/components/community/community-report-button";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { getCurrentUser } from "@/features/auth/current-user";
import { useCommunityComments, useCreateCommunityComment, useDeleteCommunityComment } from "@/features/community/hooks/use-community";

const commentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(2, "댓글은 2자 이상 입력해주세요.")
    .max(500, "댓글은 500자 이하로 입력해주세요."),
});

type CommentFormValues = z.infer<typeof commentSchema>;

type CommunityCommentsProps = {
  postId: number;
};

export function CommunityComments({ postId }: CommunityCommentsProps) {
  const currentUser = getCurrentUser();
  const commentsQuery = useCommunityComments(postId);
  const createComment = useCreateCommunityComment(postId);
  const deleteComment = useDeleteCommunityComment();
  const form = useForm<CommentFormValues>({
    defaultValues: { content: "" },
    resolver: zodResolver(commentSchema),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <MessageCircle className="size-5 text-rosewood-700" />
          댓글
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-3"
          onSubmit={form.handleSubmit((values) => {
            createComment.mutate(values.content.trim(), {
              onSuccess: () => form.reset(),
            });
          })}
        >
          <Textarea placeholder="댓글을 입력해주세요." {...form.register("content")} />
          {form.formState.errors.content ? (
            <p className="text-sm text-destructive">{form.formState.errors.content.message}</p>
          ) : null}
          <div className="flex justify-end">
            <Button disabled={createComment.isPending} type="submit">
              {createComment.isPending ? "등록 중" : "댓글 등록"}
            </Button>
          </div>
        </form>

        <div className="mt-6 grid gap-3">
          {commentsQuery.isLoading ? (
            <CommentSkeleton />
          ) : commentsQuery.isError ? (
            <EmptyState
              actionLabel="다시 시도"
              description="댓글을 불러오는 중 문제가 발생했습니다."
              onAction={() => {
                void commentsQuery.refetch();
              }}
              title="댓글을 불러오지 못했어요"
            />
          ) : commentsQuery.data && commentsQuery.data.length > 0 ? (
            commentsQuery.data.map((comment) => (
              <div className="rounded-lg border bg-white p-4" key={comment.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{comment.authorNickname}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.createdAt), {
                        addSuffix: true,
                        locale: ko,
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {comment.userId === currentUser.id ? (
                      <Button
                        aria-label="댓글 삭제"
                        disabled={deleteComment.isPending}
                        onClick={() => deleteComment.mutate(comment.id)}
                        size="icon"
                        type="button"
                        variant="ghost"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    ) : null}
                  </div>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                  {comment.content}
                </p>
                <div className="mt-2 flex justify-end">
                  <CommunityReportButton targetId={comment.id} targetType="comment" />
                </div>
              </div>
            ))
          ) : (
            <EmptyState
              description="가장 먼저 의견을 남겨보세요."
              title="아직 댓글이 없어요"
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function CommentSkeleton() {
  return (
    <div className="grid gap-3">
      {Array.from({ length: 3 }).map((_, index) => (
        <div className="rounded-lg border bg-white p-4" key={index}>
          <Skeleton className="h-5 w-28" />
          <Skeleton className="mt-3 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}
