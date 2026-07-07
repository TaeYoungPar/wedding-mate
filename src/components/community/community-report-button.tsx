"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Flag } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCreateCommunityReport } from "@/features/community/hooks/use-community";
import type { CommunityReportTargetType } from "@/types/community";

const reportSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(5, "신고 사유를 5자 이상 입력해주세요.")
    .max(300, "신고 사유는 300자 이하로 입력해주세요."),
});

type ReportFormValues = z.infer<typeof reportSchema>;

type CommunityReportButtonProps = {
  targetId: number;
  targetType: CommunityReportTargetType;
};

export function CommunityReportButton({ targetId, targetType }: CommunityReportButtonProps) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const reportMutation = useCreateCommunityReport();
  const form = useForm<ReportFormValues>({
    defaultValues: { reason: "" },
    resolver: zodResolver(reportSchema),
  });

  if (done) {
    return <p className="text-xs text-muted-foreground">신고가 접수되었습니다.</p>;
  }

  return (
    <div className="grid gap-2">
      <Button onClick={() => setOpen((current) => !current)} size="sm" type="button" variant="ghost">
        <Flag className="size-4" />
        신고
      </Button>
      {open ? (
        <form
          className="grid gap-2 rounded-lg border bg-muted/40 p-3"
          onSubmit={form.handleSubmit((values) => {
            reportMutation.mutate(
              {
                reason: values.reason.trim(),
                targetId,
                targetType,
              },
              {
                onSuccess: () => {
                  setDone(true);
                  setOpen(false);
                  form.reset();
                },
              },
            );
          })}
        >
          <Textarea className="min-h-20" placeholder="신고 사유를 입력해주세요." {...form.register("reason")} />
          {form.formState.errors.reason ? (
            <p className="text-sm text-destructive">{form.formState.errors.reason.message}</p>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button onClick={() => setOpen(false)} size="sm" type="button" variant="outline">
              취소
            </Button>
            <Button disabled={reportMutation.isPending} size="sm" type="submit">
              접수
            </Button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
