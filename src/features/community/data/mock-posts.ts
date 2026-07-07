import type { CommunityComment, CommunityPost, CommunityPostSummary, CommunityReport } from "@/types/community";

export const seedCommunityPosts: CommunityPost[] = [
  {
    id: 1,
    userId: "demo-user-2",
    authorNickname: "홀투어중",
    category: "웨딩홀 상담 후기",
    title: "강남권 홀 상담 3곳 돌고 느낀 실제 체크 포인트",
    content:
      "견적서 금액보다 보증인원, 주차 동선, 홀 간격이 체감 만족도에 더 크게 느껴졌어요. 특히 토요일 저녁 예식은 이전 팀과 다음 팀 동선이 겹치는지 꼭 확인해보세요. 상담 때는 괜찮아 보여도 실제 예식 시간대에 방문하면 분위기가 꽤 다릅니다.",
    viewCount: 248,
    likeCount: 34,
    likedUserIds: ["demo-user-3", "demo-user-4"],
    createdAt: "2026-06-26T09:10:00.000Z",
    updatedAt: "2026-06-26T09:10:00.000Z",
  },
  {
    id: 2,
    userId: "demo-user-3",
    authorNickname: "작은예식파",
    category: "스몰웨딩",
    title: "70명 규모 레스토랑 웨딩, 식사 만족도를 어디까지 봐야 할까요?",
    content:
      "코스 구성은 마음에 드는데 신부대기실과 음향 장비가 조금 애매해서 고민 중입니다. 하객 대부분이 가족과 가까운 지인이라 음식 만족도를 우선해야 할지, 예식 진행 안정성을 더 봐야 할지 의견이 궁금해요.",
    viewCount: 171,
    likeCount: 21,
    likedUserIds: ["demo-user-4"],
    createdAt: "2026-06-27T02:40:00.000Z",
    updatedAt: "2026-06-27T02:40:00.000Z",
  },
  {
    id: 3,
    userId: "demo-user-1",
    authorNickname: "예비부부 민지",
    category: "계약 전 체크",
    title: "계약서 쓰기 전에 꼭 다시 물어본 조항들 공유해요",
    content:
      "취소 수수료, 식대 인상 기준, 외부 업체 반입비는 따로 적어두고 확인하는 게 좋았습니다. 특히 식대는 계약 시점 기준인지 예식일 기준인지 꼭 물어보세요. 상담 내용은 메일이나 문자로 남겨두면 나중에 훨씬 편합니다.",
    viewCount: 326,
    likeCount: 47,
    likedUserIds: ["demo-user-2", "demo-user-3", "demo-user-4"],
    createdAt: "2026-06-28T12:00:00.000Z",
    updatedAt: "2026-06-28T12:00:00.000Z",
  },
  {
    id: 4,
    userId: "demo-user-4",
    authorNickname: "예산지킴이",
    category: "예산 고민",
    title: "총 예산 3천만원 안에서 어디를 줄이는 게 덜 아쉬울까요?",
    content:
      "홀, 스드메, 본식 스냅, 예복까지 넣으니 생각보다 빠듯합니다. 부모님은 식사와 주차를 우선하라고 하시고, 저희는 사진을 포기하기가 어렵네요. 먼저 결혼한 분들은 어디서 조정하셨나요?",
    viewCount: 204,
    likeCount: 29,
    likedUserIds: ["demo-user-1"],
    createdAt: "2026-06-29T04:25:00.000Z",
    updatedAt: "2026-06-29T04:25:00.000Z",
  },
  {
    id: 5,
    userId: "demo-user-5",
    authorNickname: "드레스고민",
    category: "스드메 고민",
    title: "스튜디오 촬영을 생략하고 본식 스냅에 집중해도 될까요?",
    content:
      "촬영 준비가 부담스럽고 자연스러운 사진을 더 좋아해서 스튜디오 촬영을 생략할까 고민 중입니다. 대신 본식 스냅과 DVD 쪽에 예산을 더 쓰는 방향이 괜찮을까요?",
    viewCount: 138,
    likeCount: 18,
    likedUserIds: [],
    createdAt: "2026-06-30T01:15:00.000Z",
    updatedAt: "2026-06-30T01:15:00.000Z",
  },
  {
    id: 6,
    userId: "demo-user-6",
    authorNickname: "선배부부J",
    category: "선배부부 조언",
    title: "본식 한 달 전 체크리스트, 이것만은 미리 해두세요",
    content:
      "혼주 동선, 축의대 담당자, 식권 관리, 폐백 여부, 답례품 수량은 생각보다 마지막 주에 몰립니다. 엑셀 한 장으로 담당자와 마감일을 나눠두면 마음이 많이 편해져요.",
    viewCount: 412,
    likeCount: 63,
    likedUserIds: ["demo-user-1", "demo-user-2"],
    createdAt: "2026-06-30T10:30:00.000Z",
    updatedAt: "2026-06-30T10:30:00.000Z",
  },
  {
    id: 7,
    userId: "demo-user-7",
    authorNickname: "결준생하루",
    category: "결혼 준비 고민",
    title: "양가 일정 맞추기가 생각보다 제일 어렵네요",
    content:
      "상견례 이후로 예식 날짜, 지역, 하객 규모를 맞추는 과정이 쉽지 않습니다. 서로 서운하지 않게 기준을 정하고 싶은데 어떤 순서로 이야기하면 좋을까요?",
    viewCount: 119,
    likeCount: 15,
    likedUserIds: [],
    createdAt: "2026-07-01T03:20:00.000Z",
    updatedAt: "2026-07-01T03:20:00.000Z",
  },
];

export const seedCommunityComments: CommunityComment[] = [
  {
    id: 1,
    postId: 1,
    userId: "demo-user-1",
    authorNickname: "예비부부 민지",
    content: "홀 간격은 생각 못 했는데 상담 예약 전에 실제 예식 시간대도 물어봐야겠네요.",
    createdAt: "2026-06-26T10:20:00.000Z",
  },
  {
    id: 2,
    postId: 2,
    userId: "demo-user-6",
    authorNickname: "선배부부J",
    content: "70명 규모면 음식 만족도가 기억에 오래 남더라고요. 음향은 리허설 가능 여부를 확인해보세요.",
    createdAt: "2026-06-27T04:05:00.000Z",
  },
  {
    id: 3,
    postId: 3,
    userId: "demo-user-2",
    authorNickname: "홀투어중",
    content: "외부 업체 반입비 진짜 중요해요. 부케, DVD, 사회자까지 따로 붙는 곳이 있더라고요.",
    createdAt: "2026-06-28T13:30:00.000Z",
  },
  {
    id: 4,
    postId: 6,
    userId: "demo-user-1",
    authorNickname: "예비부부 민지",
    content: "체크리스트 항목이 딱 필요했어요. 축의대 담당자까지 미리 정해야겠네요.",
    createdAt: "2026-06-30T12:00:00.000Z",
  },
];

export const latestCommunityPosts: CommunityPostSummary[] = seedCommunityPosts
  .slice(0, 3)
  .map((post) => ({
    id: post.id,
    userId: post.userId,
    authorNickname: post.authorNickname,
    category: post.category,
    title: post.title,
    excerpt: post.content.slice(0, 80),
    viewCount: post.viewCount,
    likeCount: post.likeCount,
    commentCount: seedCommunityComments.filter((comment) => comment.postId === post.id).length,
    isLikedByMe: post.likedUserIds.includes("demo-user-1"),
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
  }));

export const seedCommunityReports: CommunityReport[] = [
  {
    id: 1,
    targetType: "post",
    targetId: 4,
    userId: "demo-user-3",
    reason: "예산 정보가 과장된 것 같아 확인이 필요합니다.",
    status: "pending",
    createdAt: "2026-06-29T07:00:00.000Z",
  },
  {
    id: 2,
    targetType: "comment",
    targetId: 2,
    userId: "demo-user-4",
    reason: "상담 업체명을 직접 언급한 댓글입니다.",
    status: "pending",
    createdAt: "2026-06-30T02:30:00.000Z",
  },
];
