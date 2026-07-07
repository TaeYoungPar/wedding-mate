"use client";

import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

import { CommunityPostForm, normalizePostFormValues } from "@/components/community/community-post-form";
import { EmptyState } from "@/components/common/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/features/auth/current-user";
import { useCreateCommunityPost } from "@/features/community/hooks/use-community";

export function CommunityNewPostPage() {
  const router = useRouter();
  const currentUser = getCurrentUser();
  const createPost = useCreateCommunityPost();

  if (!currentUser) {
    return (
      <div className="container py-8 md:py-10">
        <EmptyState
          description="커뮤니티 글 작성은 로그인한 사용자만 가능합니다."
          title="로그인이 필요해요"
        />
      </div>
    );
  }

  return (
    <div className="container max-w-3xl py-8 md:py-10">
      <div className="mb-6">
        <p className="text-sm font-semibold text-rosewood-700">New Post</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal md:text-4xl">
          커뮤니티 글쓰기
        </h1>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="size-4" />
          현재 {currentUser.nickname} 계정으로 작성합니다.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">새 글 작성</CardTitle>
        </CardHeader>
        <CardContent>
          <CommunityPostForm
            isSubmitting={createPost.isPending}
            onCancel={() => router.push("/community")}
            onSubmit={(values) => {
              createPost.mutate(normalizePostFormValues(values), {
                onSuccess: (post) => router.push(`/community/${post.id}`),
              });
            }}
            submitLabel="작성하기"
          />
          {createPost.isError ? (
            <p className="mt-4 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              글을 저장하지 못했습니다. 다시 시도해주세요.
            </p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
