"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { regions, venueTypes } from "@/features/venues/venue-options";
import type { VenueInput } from "@/features/venues/venue-repository";
import type { Venue } from "@/types/venue";

const venueFormSchema = z.object({
  address: z.string().trim().min(5, "주소를 입력해주세요."),
  city: z.string().trim().min(1, "시/구를 입력해주세요."),
  description: z.string().trim().min(20, "설명은 20자 이상 입력해주세요."),
  imageUrls: z.string().trim().min(1, "이미지 URL을 1개 이상 입력해주세요."),
  isPublished: z.boolean(),
  latitude: z.string().trim().optional(),
  longitude: z.string().trim().optional(),
  maxGuest: z.coerce.number().int().min(1, "수용 인원을 입력해주세요."),
  mealPrice: z.coerce.number().int().min(0, "식대는 0원 이상이어야 합니다."),
  mealType: z.string().trim().min(1, "식사 형태를 입력해주세요."),
  minGuarantee: z.coerce.number().int().min(1, "최소 보증인원을 입력해주세요."),
  minGuest: z.coerce.number().int().min(1, "최소 인원을 입력해주세요."),
  moodTags: z.string().trim().min(1, "분위기 태그를 입력해주세요."),
  name: z.string().trim().min(2, "장소명을 입력해주세요."),
  parking: z.string().trim().min(1, "주차 정보를 입력해주세요."),
  region: z.enum(regions),
  rentalFee: z.coerce.number().int().min(0, "대관료는 0원 이상이어야 합니다."),
  type: z.enum(venueTypes),
}).refine((value) => value.maxGuest >= value.minGuest, {
  message: "최대 수용 인원은 최소 인원보다 크거나 같아야 합니다.",
  path: ["maxGuest"],
});

export type AdminVenueFormValues = z.infer<typeof venueFormSchema>;

type AdminVenueFormProps = {
  defaultVenue?: Venue;
  isSubmitting?: boolean;
  submitLabel: string;
  onCancel?: () => void;
  onSubmit: (input: VenueInput) => void;
};

const regionOptions = regions.map((region) => ({ label: region, value: region }));
const typeOptions = venueTypes.map((type) => ({ label: type, value: type }));

export function AdminVenueForm({
  defaultVenue,
  isSubmitting = false,
  onCancel,
  onSubmit,
  submitLabel,
}: AdminVenueFormProps) {
  const form = useForm<AdminVenueFormValues>({
    defaultValues: toFormValues(defaultVenue),
    resolver: zodResolver(venueFormSchema),
  });

  return (
    <form
      className="grid gap-5"
      onSubmit={form.handleSubmit((values) => onSubmit(toVenueInput(values)))}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="장소명" error={form.formState.errors.name?.message}>
          <Input {...form.register("name")} />
        </Field>
        <Field label="지역" error={form.formState.errors.region?.message}>
          <Controller
            control={form.control}
            name="region"
            render={({ field }) => (
              <Select
                name={field.name}
                onBlur={field.onBlur}
                onChange={field.onChange}
                options={regionOptions}
                ref={field.ref}
                value={field.value}
              />
            )}
          />
        </Field>
        <Field label="시/구" error={form.formState.errors.city?.message}>
          <Input {...form.register("city")} />
        </Field>
        <Field label="타입" error={form.formState.errors.type?.message}>
          <Controller
            control={form.control}
            name="type"
            render={({ field }) => (
              <Select
                name={field.name}
                onBlur={field.onBlur}
                onChange={field.onChange}
                options={typeOptions}
                ref={field.ref}
                value={field.value}
              />
            )}
          />
        </Field>
      </div>

      <Field label="주소" error={form.formState.errors.address?.message}>
        <Input {...form.register("address")} />
      </Field>

      <div className="grid gap-4 md:grid-cols-3">
        <Field label="최소 인원" error={form.formState.errors.minGuest?.message}>
          <Input type="number" {...form.register("minGuest", { valueAsNumber: true })} />
        </Field>
        <Field label="최대 수용 인원" error={form.formState.errors.maxGuest?.message}>
          <Input type="number" {...form.register("maxGuest", { valueAsNumber: true })} />
        </Field>
        <Field label="최소 보증인원" error={form.formState.errors.minGuarantee?.message}>
          <Input type="number" {...form.register("minGuarantee", { valueAsNumber: true })} />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="식대" error={form.formState.errors.mealPrice?.message}>
          <Input step={1000} type="number" {...form.register("mealPrice", { valueAsNumber: true })} />
        </Field>
        <Field label="대관료" error={form.formState.errors.rentalFee?.message}>
          <Input step={10000} type="number" {...form.register("rentalFee", { valueAsNumber: true })} />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="주차 정보" error={form.formState.errors.parking?.message}>
          <Input {...form.register("parking")} />
        </Field>
        <Field label="식사 형태" error={form.formState.errors.mealType?.message}>
          <Input {...form.register("mealType")} />
        </Field>
      </div>

      <Field label="분위기 태그" error={form.formState.errors.moodTags?.message}>
        <Input placeholder="예: 채광, 단독홀, 클래식" {...form.register("moodTags")} />
      </Field>

      <Field label="이미지 URL" error={form.formState.errors.imageUrls?.message}>
        <Textarea
          className="min-h-24"
          placeholder="이미지 URL을 줄바꿈으로 입력하세요. Supabase Storage 업로드 URL을 저장할 수 있도록 준비된 필드입니다."
          {...form.register("imageUrls")}
        />
      </Field>

      <Field label="설명" error={form.formState.errors.description?.message}>
        <Textarea className="min-h-36" {...form.register("description")} />
      </Field>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="위도" error={form.formState.errors.latitude?.message}>
          <Input placeholder="선택 입력" {...form.register("latitude")} />
        </Field>
        <Field label="경도" error={form.formState.errors.longitude?.message}>
          <Input placeholder="선택 입력" {...form.register("longitude")} />
        </Field>
      </div>

      <label className="flex items-center gap-2 rounded-lg border bg-muted/40 p-3 text-sm font-medium">
        <input className="size-4" type="checkbox" {...form.register("isPublished")} />
        공개 상태
      </label>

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

function Field({ children, error, label }: { children: React.ReactNode; error?: string; label: string }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}

function toFormValues(venue?: Venue): AdminVenueFormValues {
  return {
    address: venue?.address ?? "",
    city: venue?.city ?? "",
    description: venue?.description ?? "",
    imageUrls: venue?.imageUrls.join("\n") ?? "",
    isPublished: venue?.isPublished ?? true,
    latitude: venue?.latitude?.toString() ?? "",
    longitude: venue?.longitude?.toString() ?? "",
    maxGuest: venue?.maxGuest ?? 200,
    mealPrice: venue?.mealPrice ?? 80000,
    mealType: venue?.mealType ?? "뷔페",
    minGuarantee: venue?.minGuarantee ?? 80,
    minGuest: venue?.minGuest ?? 50,
    moodTags: venue?.moodTags.join(", ") ?? "채광, 프라이빗",
    name: venue?.name ?? "",
    parking: venue?.parking ?? "",
    region: (venue?.region ?? "서울") as AdminVenueFormValues["region"],
    rentalFee: venue?.rentalFee ?? 2000000,
    type: venue?.type ?? "일반 웨딩홀",
  };
}

function toVenueInput(values: AdminVenueFormValues): VenueInput {
  return {
    address: values.address.trim(),
    city: values.city.trim(),
    description: values.description.trim(),
    imageUrls: values.imageUrls
      .split("\n")
      .map((url) => url.trim())
      .filter(Boolean),
    isPublished: values.isPublished,
    latitude: values.latitude ? Number(values.latitude) : null,
    longitude: values.longitude ? Number(values.longitude) : null,
    maxGuest: values.maxGuest,
    mealPrice: values.mealPrice,
    mealType: values.mealType.trim(),
    minGuarantee: values.minGuarantee,
    minGuest: values.minGuest,
    moodTags: values.moodTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    name: values.name.trim(),
    parking: values.parking.trim(),
    region: values.region,
    rentalFee: values.rentalFee,
    type: values.type,
  };
}

