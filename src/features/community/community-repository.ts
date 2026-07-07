import { getCurrentUser } from "@/features/auth/current-user";
import { seedCommunityComments, seedCommunityPosts, seedCommunityReports } from "@/features/community/data/mock-posts";
import type {
  CommunityCategory,
  CommunityComment,
  CommunityPost,
  CommunityPostDetail,
  CommunityPostFilters,
  CommunityPostSummary,
  CommunityReport,
  CommunityReportTargetType,
} from "@/types/community";

const storageKey = "wedding-mate-community-v2";
const readDelayMs = 0;
const mutationDelayMs = 60;

type CommunityStorage = {
  posts: CommunityPost[];
  comments: CommunityComment[];
  reports: CommunityReport[];
};

type CreatePostInput = {
  category: CommunityCategory;
  title: string;
  content: string;
};

type UpdatePostInput = CreatePostInput & {
  postId: number;
};

async function wait(delayMs: number) {
  if (delayMs <= 0) {
    return;
  }

  await new Promise((resolve) => setTimeout(resolve, delayMs));
}

function createInitialState(): CommunityStorage {
  return {
    posts: clone(seedCommunityPosts),
    comments: clone(seedCommunityComments),
    reports: clone(seedCommunityReports),
  };
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function loadState(): CommunityStorage {
  if (!canUseStorage()) {
    return createInitialState();
  }

  const raw = window.localStorage.getItem(storageKey);

  if (!raw) {
    const initialState = createInitialState();
    saveState(initialState);
    return initialState;
  }

  try {
    const parsed = JSON.parse(raw) as CommunityStorage;
    return {
      comments: Array.isArray(parsed.comments) ? parsed.comments : [],
      posts: Array.isArray(parsed.posts) ? parsed.posts : [],
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
    };
  } catch {
    const initialState = createInitialState();
    saveState(initialState);
    return initialState;
  }
}

function saveState(state: CommunityStorage) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(storageKey, JSON.stringify(state));
}

function nextId(items: Array<{ id: number }>) {
  return items.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;
}

function toSummary(
  post: CommunityPost,
  comments: CommunityComment[],
  currentUserId: string,
): CommunityPostSummary {
  return {
    id: post.id,
    userId: post.userId,
    authorNickname: post.authorNickname,
    category: post.category,
    title: post.title,
    excerpt: post.content.length > 96 ? `${post.content.slice(0, 96)}...` : post.content,
    viewCount: post.viewCount,
    likeCount: post.likeCount,
    commentCount: comments.filter((comment) => comment.postId === post.id).length,
    isLikedByMe: post.likedUserIds.includes(currentUserId),
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
  };
}

function toDetail(
  post: CommunityPost,
  comments: CommunityComment[],
  currentUserId: string,
): CommunityPostDetail {
  return {
    ...post,
    commentCount: comments.filter((comment) => comment.postId === post.id).length,
    isLikedByMe: post.likedUserIds.includes(currentUserId),
  };
}

export async function getCommunityPosts(
  filters: CommunityPostFilters,
): Promise<CommunityPostSummary[]> {
  await wait(readDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const keyword = filters.search.trim().toLowerCase();

  const filtered = state.posts.filter((post) => {
    if (filters.category !== "all" && post.category !== filters.category) {
      return false;
    }

    if (!keyword) {
      return true;
    }

    return `${post.title} ${post.content} ${post.authorNickname}`
      .toLowerCase()
      .includes(keyword);
  });

  return filtered
    .sort((a, b) => {
      if (filters.sort === "popular") {
        return b.likeCount + b.viewCount * 0.05 - (a.likeCount + a.viewCount * 0.05);
      }

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    })
    .map((post) => toSummary(post, state.comments, currentUser.id));
}

export async function getCommunityPost(postId: number): Promise<CommunityPostDetail | null> {
  await wait(readDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const post = state.posts.find((item) => item.id === postId);

  return post && !post.isHidden ? toDetail(post, state.comments, currentUser.id) : null;
}

export async function getCommunityComments(postId: number): Promise<CommunityComment[]> {
  await wait(readDelayMs);

  const state = loadState();
  return state.comments
    .filter((comment) => comment.postId === postId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}

export async function createCommunityPost(input: CreatePostInput): Promise<CommunityPostDetail> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const now = new Date().toISOString();
  const post: CommunityPost = {
    id: nextId(state.posts),
    userId: currentUser.id,
    authorNickname: currentUser.nickname,
    category: input.category,
    title: input.title,
    content: input.content,
    viewCount: 0,
    likeCount: 0,
    likedUserIds: [],
    createdAt: now,
    updatedAt: now,
  };

  const nextState = {
    ...state,
    posts: [post, ...state.posts],
  };
  saveState(nextState);

  return toDetail(post, nextState.comments, currentUser.id);
}

export async function updateCommunityPost(input: UpdatePostInput): Promise<CommunityPostDetail> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const post = state.posts.find((item) => item.id === input.postId);

  if (!post) {
    throw new Error("게시글을 찾을 수 없습니다.");
  }

  if (post.userId !== currentUser.id) {
    throw new Error("작성자만 수정할 수 있습니다.");
  }

  const updatedPost: CommunityPost = {
    ...post,
    category: input.category,
    title: input.title,
    content: input.content,
    updatedAt: new Date().toISOString(),
  };
  const nextState = {
    ...state,
    posts: state.posts.map((item) => (item.id === input.postId ? updatedPost : item)),
  };
  saveState(nextState);

  return toDetail(updatedPost, nextState.comments, currentUser.id);
}

export async function deleteCommunityPost(postId: number): Promise<void> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const post = state.posts.find((item) => item.id === postId);

  if (!post) {
    throw new Error("게시글을 찾을 수 없습니다.");
  }

  if (post.userId !== currentUser.id) {
    throw new Error("작성자만 삭제할 수 있습니다.");
  }

  saveState({
    ...state,
    comments: state.comments.filter((comment) => comment.postId !== postId),
    posts: state.posts.filter((item) => item.id !== postId),
  });
}

export async function incrementCommunityPostView(postId: number): Promise<CommunityPostDetail | null> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const post = state.posts.find((item) => item.id === postId);

  if (!post) {
    return null;
  }

  const updatedPost = {
    ...post,
    viewCount: post.viewCount + 1,
  };
  const nextState = {
    ...state,
    posts: state.posts.map((item) => (item.id === postId ? updatedPost : item)),
  };
  saveState(nextState);

  return toDetail(updatedPost, nextState.comments, currentUser.id);
}

export async function toggleCommunityPostLike(postId: number): Promise<CommunityPostDetail> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const post = state.posts.find((item) => item.id === postId);

  if (!post) {
    throw new Error("게시글을 찾을 수 없습니다.");
  }

  const isLiked = post.likedUserIds.includes(currentUser.id);
  const updatedPost: CommunityPost = {
    ...post,
    likedUserIds: isLiked
      ? post.likedUserIds.filter((userId) => userId !== currentUser.id)
      : [...post.likedUserIds, currentUser.id],
    likeCount: isLiked ? Math.max(0, post.likeCount - 1) : post.likeCount + 1,
  };
  const nextState = {
    ...state,
    posts: state.posts.map((item) => (item.id === postId ? updatedPost : item)),
  };
  saveState(nextState);

  return toDetail(updatedPost, nextState.comments, currentUser.id);
}

export async function createCommunityComment({
  content,
  postId,
}: {
  postId: number;
  content: string;
}): Promise<CommunityComment> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const postExists = state.posts.some((post) => post.id === postId);

  if (!postExists) {
    throw new Error("게시글을 찾을 수 없습니다.");
  }

  const comment: CommunityComment = {
    id: nextId(state.comments),
    postId,
    userId: currentUser.id,
    authorNickname: currentUser.nickname,
    content,
    createdAt: new Date().toISOString(),
  };

  saveState({
    ...state,
    comments: [...state.comments, comment],
  });

  return comment;
}

export async function deleteCommunityComment(commentId: number): Promise<CommunityComment> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const comment = state.comments.find((item) => item.id === commentId);

  if (!comment) {
    throw new Error("댓글을 찾을 수 없습니다.");
  }

  if (comment.userId !== currentUser.id) {
    throw new Error("작성자만 삭제할 수 있습니다.");
  }

  saveState({
    ...state,
    comments: state.comments.filter((item) => item.id !== commentId),
  });

  return comment;
}

export async function createCommunityReport({
  reason,
  targetId,
  targetType,
}: {
  targetType: CommunityReportTargetType;
  targetId: number;
  reason: string;
}): Promise<CommunityReport> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const report: CommunityReport = {
    id: nextId(state.reports),
    targetType,
    targetId,
    userId: currentUser.id,
    reason,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  saveState({
    ...state,
    reports: [...state.reports, report],
  });

  return report;
}

export async function getAdminCommunityPosts(): Promise<CommunityPostDetail[]> {
  await wait(readDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();

  return state.posts
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((post) => toDetail(post, state.comments, currentUser.id));
}

export async function getAdminCommunityReports(): Promise<CommunityReport[]> {
  await wait(readDelayMs);

  const state = loadState();
  return state.reports.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function setCommunityPostHidden({
  isHidden,
  postId,
}: {
  postId: number;
  isHidden: boolean;
}): Promise<CommunityPostDetail> {
  await wait(mutationDelayMs);

  const currentUser = getCurrentUser();
  const state = loadState();
  const post = state.posts.find((item) => item.id === postId);

  if (!post) {
    throw new Error("게시글을 찾을 수 없습니다.");
  }

  const updatedPost: CommunityPost = {
    ...post,
    isHidden,
    updatedAt: new Date().toISOString(),
  };

  const nextState = {
    ...state,
    posts: state.posts.map((item) => (item.id === postId ? updatedPost : item)),
  };
  saveState(nextState);

  return toDetail(updatedPost, nextState.comments, currentUser.id);
}

export async function adminDeleteCommunityPost(postId: number): Promise<void> {
  await wait(mutationDelayMs);

  const state = loadState();
  const post = state.posts.find((item) => item.id === postId);

  if (!post) {
    throw new Error("게시글을 찾을 수 없습니다.");
  }

  saveState({
    ...state,
    comments: state.comments.filter((comment) => comment.postId !== postId),
    posts: state.posts.filter((item) => item.id !== postId),
    reports: state.reports.filter(
      (report) => !(report.targetType === "post" && report.targetId === postId),
    ),
  });
}
