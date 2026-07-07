"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Calculator } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateVenueEstimate, formatKrw } from "@/features/venues/venue-utils";
import type { Venue } from "@/types/venue";

const estimateSchema = z.object({
  extraCost: z.coerce
    .number({ invalid_type_error: "기타 비용을 입력해주세요." })
    .int("원 단위로 입력해주세요.")
    .min(0, "0원 이상 입력해주세요."),
  guestCount: z.coerce
    .number({ invalid_type_error: "하객 수를 입력해주세요." })
    .int("정수로 입력해주세요.")
    .min(1, "1명 이상 입력해주세요."),
});

type EstimateFormValues = z.infer<typeof estimateSchema>;

type VenueEstimateCalculatorProps = {
  venue: Venue;
};

export function VenueEstimateCalculator({ venue }: VenueEstimateCalculatorProps) {
  const form = useForm<EstimateFormValues>({
    defaultValues: {
      extraCost: 0,
      guestCount: venue.minGuarantee,
    },
    mode: "onChange",
    resolver: zodResolver(estimateSchema),
  });

  const guestCount = form.watch("guestCount");
  const extraCost = form.watch("extraCost");
  const safeGuestCount = Number.isFinite(guestCount) ? guestCount : 0;
  const safeExtraCost = Number.isFinite(extraCost) ? extraCost : 0;
  const estimate = calculateVenueEstimate({
    extraCost: safeExtraCost,
    guestCount: safeGuestCount,
    mealPrice: venue.mealPrice,
    rentalFee: venue.rentalFee,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Calculator className="size-5 text-rosewood-700" />
          예상 견적 계산기
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-2">
            <Label htmlFor="guestCount">예상 하객 수</Label>
            <Input
              id="guestCount"
              inputMode="numeric"
              min={1}
              type="number"
              {...form.register("guestCount", { valueAsNumber: true })}
            />
            {form.formState.errors.guestCount ? (
              <p className="text-sm text-destructive">
                {form.formState.errors.guestCount.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="extraCost">기타 예상 비용</Label>
            <Input
              id="extraCost"
              inputMode="numeric"
              min={0}
              step={10000}
              type="number"
              {...form.register("extraCost", { valueAsNumber: true })}
            />
            {form.formState.errors.extraCost ? (
              <p className="text-sm text-destructive">
                {form.formState.errors.extraCost.message}
              </p>
            ) : null}
          </div>
        </form>

        <div className="mt-5 rounded-lg border bg-[#fff8ed] p-4">
          <div className="grid gap-3 text-sm">
            <EstimateRow label="식대 합계" value={formatKrw(estimate.mealTotal)} />
            <EstimateRow label="대관료" value={formatKrw(estimate.rentalFee)} />
            <EstimateRow label="기타 비용" value={formatKrw(estimate.extraCost)} />
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <p className="text-sm text-muted-foreground">총 예상 비용</p>
            <p className="mt-1 text-2xl font-semibold text-rosewood-700">
              {formatKrw(estimate.total)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function EstimateRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
