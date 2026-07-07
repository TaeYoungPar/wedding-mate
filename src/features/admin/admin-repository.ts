import { getAdminCommunityPosts, getAdminCommunityReports } from "@/features/community/community-repository";
import { getAllVenues } from "@/features/venues/venue-repository";

export async function getAdminDashboardStats() {
  const [venues, posts, reports] = await Promise.all([
    getAllVenues(),
    getAdminCommunityPosts(),
    getAdminCommunityReports(),
  ]);

  const reportedPostIds = new Set(
    reports
      .filter((report) => report.status === "pending" && report.targetType === "post")
      .map((report) => report.targetId),
  );

  return {
    recentPosts: posts.slice(0, 5),
    recentVenues: venues.slice(0, 5),
    reportedPostCount: reportedPostIds.size,
    totalPosts: posts.length,
    totalVenues: venues.length,
  };
}
