import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getCurrentUser } from "@/features/auth/current-user";
import {
  createCommunityComment,
  createCommunityPost,
  createCommunityReport,
  deleteCommunityComment,
  deleteCommunityPost,
  getCommunityComments,
  getCommunityPost,
  getCommunityPosts,
  incrementCommunityPostView,
  toggleCommunityPostLike,
  updateCommunityPost,
} from "@/features/community/community-repository";
import type {
  CommunityCategory,
  CommunityPostDetail,
  CommunityPostFilters,
  CommunityPostSummary,
  CommunityReportTargetType,
} from "@/types/community";

const communityPostsKey = ["community-posts"] as const;
const communityPostKey = (postId: number) => ["community-post", postId] as const;
const communityCommentsKey = (postId: number) => ["community-comments", postId] as const;

export function useCommunityPosts(filters: CommunityPostFilters) {
  return useQuery({
    queryKey: [...communityPostsKey, filters],
    queryFn: () => getCommunityPosts(filters),
  });
}

export function useCommunityPost(postId: number) {
  return useQuery({
    queryKey: communityPostKey(postId),
    queryFn: () => getCommunityPost(postId),
  });
}

export function useCommunityComments(postId: number) {
  return useQuery({
    queryKey: communityCommentsKey(postId),
    queryFn: () => getCommunityComments(postId),
  });
}

export function useCreateCommunityPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCommunityPost,
    onSuccess: (post) => {
      void queryClient.invalidateQueries({ queryKey: communityPostsKey });
      queryClient.setQueryData(communityPostKey(post.id), post);
    },
  });
}

export function useUpdateCommunityPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCommunityPost,
    onSuccess: (post) => {
      queryClient.setQueryData(communityPostKey(post.id), post);
      void queryClient.invalidateQueries({ queryKey: communityPostsKey });
    },
  });
}

export function useDeleteCommunityPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCommunityPost,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: communityPostsKey });
    },
  });
}

export function useIncrementCommunityPostView(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => incrementCommunityPostView(postId),
    onSuccess: (post) => {
      if (!post) {
        return;
      }

      queryClient.setQueryData(communityPostKey(post.id), post);
      queryClient.setQueriesData<CommunityPostSummary[]>(
        { queryKey: communityPostsKey },
        (oldPosts) =>
          oldPosts?.map((item) =>
            item.id === post.id ? { ...item, viewCount: post.viewCount } : item,
          ),
      );
    },
  });
}

export function useToggleCommunityPostLike(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => toggleCommunityPostLike(postId),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: communityPostKey(postId) });
      await queryClient.cancelQueries({ queryKey: communityPostsKey });

      const previousPost = queryClient.getQueryData<CommunityPostDetail | null>(
        communityPostKey(postId),
      );
      const previousPostLists = queryClient.getQueriesData<CommunityPostSummary[]>({
        queryKey: communityPostsKey,
      });
      const currentUser = getCurrentUser();

      queryClient.setQueryData<CommunityPostDetail | null>(
        communityPostKey(postId),
        (oldPost) => {
          if (!oldPost) {
            return oldPost;
          }

          const nextLiked = !oldPost.isLikedByMe;
          return {
            ...oldPost,
            isLikedByMe: nextLiked,
            likedUserIds: nextLiked
              ? [...oldPost.likedUserIds, currentUser.id]
              : oldPost.likedUserIds.filter((userId) => userId !== currentUser.id),
            likeCount: nextLiked
              ? oldPost.likeCount + 1
              : Math.max(0, oldPost.likeCount - 1),
          };
        },
      );

      queryClient.setQueriesData<CommunityPostSummary[]>(
        { queryKey: communityPostsKey },
        (oldPosts) =>
          oldPosts?.map((post) => {
            if (post.id !== postId) {
              return post;
            }

            const nextLiked = !post.isLikedByMe;
            return {
              ...post,
              isLikedByMe: nextLiked,
              likeCount: nextLiked
                ? post.likeCount + 1
                : Math.max(0, post.likeCount - 1),
            };
          }),
      );

      return { previousPost, previousPostLists };
    },
    onError: (_error, _variables, context) => {
      if (context?.previousPost !== undefined) {
        queryClient.setQueryData(communityPostKey(postId), context.previousPost);
      }

      context?.previousPostLists.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSuccess: (post) => {
      queryClient.setQueryData(communityPostKey(post.id), post);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: communityPostKey(postId) });
      void queryClient.invalidateQueries({ queryKey: communityPostsKey });
    },
  });
}

export function useCreateCommunityComment(postId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) => createCommunityComment({ postId, content }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: communityCommentsKey(postId) });
      void queryClient.invalidateQueries({ queryKey: communityPostKey(postId) });
      void queryClient.invalidateQueries({ queryKey: communityPostsKey });
    },
  });
}

export function useDeleteCommunityComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCommunityComment,
    onSuccess: (comment) => {
      void queryClient.invalidateQueries({ queryKey: communityCommentsKey(comment.postId) });
      void queryClient.invalidateQueries({ queryKey: communityPostKey(comment.postId) });
      void queryClient.invalidateQueries({ queryKey: communityPostsKey });
    },
  });
}

export function useCreateCommunityReport() {
  return useMutation({
    mutationFn: ({
      reason,
      targetId,
      targetType,
    }: {
      targetType: CommunityReportTargetType;
      targetId: number;
      reason: string;
    }) => createCommunityReport({ reason, targetId, targetType }),
  });
}

export type CommunityPostFormValues = {
  category: CommunityCategory;
  title: string;
  content: string;
};
