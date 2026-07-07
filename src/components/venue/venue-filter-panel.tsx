"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, type SelectOption } from "@/components/ui/select";
import {
  guestOptions,
  mealPriceOptions,
  rentalFeeOptions,
  sortOptions,
  venueFilterSchema,
  type VenueFilterValues,
} from "@/features/venues/venue-filter-schema";
import { regions, venueTypes } from "@/features/venues/venue-options";

type VenueFilterPanelProps = {
  defaultValues: VenueFilterValues;
  onReset: () => void;
  onSubmit: (values: VenueFilterValues) => void;
};

const regionOptions: SelectOption[] = [
  { label: "전체 지역", value: "all" },
  ...regions.map((region) => ({ label: region, value: region })),
];

const typeOptions: SelectOption[] = [
  { label: "전체 타입", value: "all" },
  ...venueTypes.map((type) => ({ label: type, value: type })),
];

const fieldConfigs: Array<{
  label: string;
  name: keyof VenueFilterValues;
  options: SelectOption[];
}> = [
  { label: "지역", name: "region", options: regionOptions },
  { label: "타입", name: "type", options: typeOptions },
  { label: "하객 수", name: "guest", options: guestOptions },
  { label: "식대 범위", name: "mealPrice", options: mealPriceOptions },
  { label: "대관료 범위", name: "rentalFee", options: rentalFeeOptions },
  { label: "정렬", name: "sort", options: sortOptions },
];

export function VenueFilterPanel({
  defaultValues,
  onReset,
  onSubmit,
}: VenueFilterPanelProps) {
  const form = useForm<VenueFilterValues>({
    defaultValues,
    resolver: zodResolver(venueFilterSchema),
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  const content = (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      {fieldConfigs.map((field) => (
        <div className="grid gap-2" key={field.name}>
          <Label htmlFor={field.name}>{field.label}</Label>
          <Controller
            control={form.control}
            name={field.name}
            render={({ field: controllerField }) => (
              <Select
                id={field.name}
                name={controllerField.name}
                onBlur={controllerField.onBlur}
                onChange={controllerField.onChange}
                options={field.options}
                ref={controllerField.ref}
                value={controllerField.value}
              />
            )}
          />
        </div>
      ))}

      <div className="grid grid-cols-2 gap-2 pt-2">
        <Button type="submit">적용</Button>
        <Button
          onClick={() => {
            form.reset();
            onReset();
          }}
          type="button"
          variant="outline"
        >
          초기화
        </Button>
      </div>
    </form>
  );

  return (
    <>
      <details className="group rounded-lg border bg-white p-4 shadow-sm lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="size-4" />
            필터
          </span>
          <ChevronDown className="size-4 transition group-open:rotate-180" />
        </summary>
        <div className="mt-4">{content}</div>
      </details>

      <aside className="hidden h-fit rounded-lg border bg-white p-5 shadow-sm lg:block">
        <div className="mb-4 flex items-center gap-2 font-semibold">
          <SlidersHorizontal className="size-4" />
          필터
        </div>
        {content}
      </aside>
    </>
  );
}
