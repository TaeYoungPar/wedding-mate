"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { communityCategories, type CommunityCategory } from "@/types/community";

const postSchema = z.object({
  category: z.enum(communityCategories, {
    required_error: "카테고리를 선택해주세요.",
  }),
  title: z
    .string()
    .trim()
    .min(5, "제목은 5자 이상 입력해주세요.")
    .max(80, "제목은 80자 이하로 입력해주세요."),
  content: z
    .string()
    .trim()
    .min(20, "내용은 20자 이상 입력해주세요.")
    .max(3000, "내용은 3000자 이하로 입력해주세요."),
});

export type CommunityPostFormValues = z.infer<typeof postSchema>;

type CommunityPostFormProps = {
  defaultValues?: CommunityPostFormValues;
  isSubmitting?: boolean;
  submitLabel: string;
  onCancel?: () => void;
  onSubmit: (values: CommunityPostFormValues) => void;
};

const categoryOptions = communityCategories.map((category) => ({
  label: category,
  value: category,
}));

export function CommunityPostForm({
  defaultValues,
  isSubmitting = false,
  onCancel,
  onSubmit,
  submitLabel,
}: CommunityPostFormProps) {
  const form = useForm<CommunityPostFormValues>({
    defaultValues: defaultValues ?? {
      category: "결혼 준비 고민",
      content: "",
      title: "",
    },
    resolver: zodResolver(postSchema),
  });

  return (
    <form className="grid gap-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-2">
        <Label htmlFor="category">카테고리</Label>
        <Controller
          control={form.control}
          name="category"
          render={({ field }) => (
            <Select
              id="category"
              name={field.name}
              onBlur={field.onBlur}
              onChange={field.onChange}
              options={categoryOptions}
              ref={field.ref}
              value={field.value}
            />
          )}
        />
        {form.formState.errors.category ? (
          <p className="text-sm text-destructive">{form.formState.errors.category.message}</p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="title">제목</Label>
        <Input id="title" placeholder="예: 홀 상담 전에 꼭 물어볼 질문이 있을까요?" {...form.register("title")} />
        {form.formState.errors.title ? (
          <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="content">내용</Label>
        <Textarea
          className="min-h-64"
          id="content"
          placeholder="상황, 고민 지점, 이미 확인한 내용을 함께 적어주면 더 좋은 답변을 받을 수 있어요."
          {...form.register("content")}
        />
        {form.formState.errors.content ? (
          <p className="text-sm text-destructive">{form.formState.errors.content.message}</p>
        ) : null}
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel ? (
          <Button disabled={isSubmitting} onClick={onCancel} type="button" variant="outline">
            취소
          </Button>
        ) : null}
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? "저장 중" : submitLabel}
        </Button>
      </div>
    </form>
  );
}

export function normalizePostFormValues(values: CommunityPostFormValues) {
  return {
    category: values.category as CommunityCategory,
    content: values.content.trim(),
    title: values.title.trim(),
  };
}
