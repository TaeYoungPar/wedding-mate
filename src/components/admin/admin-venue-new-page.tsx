"use client";

import { useRouter } from "next/navigation";

import { AdminVenueForm } from "@/components/admin/admin-venue-form";
import { useToast } from "@/components/common/toast-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCreateAdminVenue } from "@/features/admin/hooks/use-admin";

export function AdminVenueNewPage() {
  const router = useRouter();
  const { toast } = useToast();
  const createVenue = useCreateAdminVenue();

  return (
    <div className="container max-w-4xl pb-10">
      <div className="mb-5">
        <p className="text-sm font-semibold text-rosewood-700">New Venue</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">장소 등록</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          이미지 URL은 현재 직접 입력 방식이며, Supabase Storage 업로드 URL을 저장할 수 있도록 구조를 준비했습니다.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">장소 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <AdminVenueForm
            isSubmitting={createVenue.isPending}
            onCancel={() => router.push("/admin/venues")}
            onSubmit={(input) => {
              createVenue.mutate(input, {
                onError: () =>
                  toast({
                    title: "장소 등록 실패",
                    description: "필수값을 확인하고 다시 시도해주세요.",
                    variant: "error",
                  }),
                onSuccess: () => {
                  toast({ title: "장소를 등록했습니다.", variant: "success" });
                  router.push("/admin/venues");
                },
              });
            }}
            submitLabel="등록하기"
          />
        </CardContent>
      </Card>
    </div>
  );
}
