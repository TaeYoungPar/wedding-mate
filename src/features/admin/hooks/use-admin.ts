import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getAdminDashboardStats } from "@/features/admin/admin-repository";
import {
  adminDeleteCommunityPost,
  getAdminCommunityPosts,
  getAdminCommunityReports,
  setCommunityPostHidden,
} from "@/features/community/community-repository";
import {
  createVenue,
  deleteVenue,
  getAllVenues,
  updateVenue,
  type VenueInput,
} from "@/features/venues/venue-repository";

const adminDashboardKey = ["admin-dashboard"] as const;
const adminVenuesKey = ["admin-venues"] as const;
const adminPostsKey = ["admin-posts"] as const;
const adminReportsKey = ["admin-reports"] as const;
const publicVenuesKey = ["venues"] as const;
const publicCommunityPostsKey = ["community-posts"] as const;

export function useAdminDashboard() {
  return useQuery({
    queryKey: adminDashboardKey,
    queryFn: getAdminDashboardStats,
  });
}

export function useAdminVenues() {
  return useQuery({
    queryKey: adminVenuesKey,
    queryFn: getAllVenues,
  });
}

export function useCreateAdminVenue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: VenueInput) => createVenue(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminDashboardKey });
      void queryClient.invalidateQueries({ queryKey: adminVenuesKey });
      void queryClient.invalidateQueries({ queryKey: publicVenuesKey });
    },
  });
}

export function useUpdateAdminVenue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ input, venueId }: { venueId: number; input: VenueInput }) =>
      updateVenue(venueId, input),
    onSuccess: (_venue, variables) => {
      void queryClient.invalidateQueries({ queryKey: adminDashboardKey });
      void queryClient.invalidateQueries({ queryKey: adminVenuesKey });
      void queryClient.invalidateQueries({ queryKey: publicVenuesKey });
      void queryClient.invalidateQueries({ queryKey: ["venues", variables.venueId] });
    },
  });
}

export function useDeleteAdminVenue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVenue,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminDashboardKey });
      void queryClient.invalidateQueries({ queryKey: adminVenuesKey });
      void queryClient.invalidateQueries({ queryKey: publicVenuesKey });
    },
  });
}

export function useAdminCommunityPosts() {
  return useQuery({
    queryKey: adminPostsKey,
    queryFn: getAdminCommunityPosts,
  });
}

export function useAdminCommunityReports() {
  return useQuery({
    queryKey: adminReportsKey,
    queryFn: getAdminCommunityReports,
  });
}

export function useToggleAdminPostHidden() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setCommunityPostHidden,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminDashboardKey });
      void queryClient.invalidateQueries({ queryKey: adminPostsKey });
      void queryClient.invalidateQueries({ queryKey: publicCommunityPostsKey });
    },
  });
}

export function useDeleteAdminCommunityPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminDeleteCommunityPost,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: adminDashboardKey });
      void queryClient.invalidateQueries({ queryKey: adminPostsKey });
      void queryClient.invalidateQueries({ queryKey: adminReportsKey });
      void queryClient.invalidateQueries({ queryKey: publicCommunityPostsKey });
    },
  });
}
