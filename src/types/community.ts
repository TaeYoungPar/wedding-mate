export const communityCategories = [
  "결혼 준비 고민",
  "웨딩홀 상담 후기",
  "스몰웨딩",
  "스드메 고민",
  "예산 고민",
  "계약 전 체크",
  "선배부부 조언",
] as const;

export type CommunityCategory = (typeof communityCategories)[number];

export type CommunitySort = "latest" | "popular";

export type CommunityPost = {
  id: number;
  userId: string;
  authorNickname: string;
  category: CommunityCategory;
  title: string;
  content: string;
  viewCount: number;
  likeCount: number;
  likedUserIds: string[];
  isHidden?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CommunityComment = {
  id: number;
  postId: number;
  userId: string;
  authorNickname: string;
  content: string;
  createdAt: string;
};

export type CommunityReportTargetType = "post" | "comment";

export type CommunityReport = {
  id: number;
  targetType: CommunityReportTargetType;
  targetId: number;
  userId: string;
  reason: string;
  status: "pending" | "reviewed" | "dismissed";
  createdAt: string;
};

export type CommunityPostSummary = {
  id: number;
  userId: string;
  authorNickname: string;
  category: CommunityCategory;
  title: string;
  excerpt: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  isLikedByMe: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CommunityPostDetail = CommunityPost & {
  commentCount: number;
  isLikedByMe: boolean;
};

export type CommunityPostFilters = {
  category: CommunityCategory | "all";
  sort: CommunitySort;
  search: string;
};


