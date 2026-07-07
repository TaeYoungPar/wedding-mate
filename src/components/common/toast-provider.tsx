"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error" | "info";

type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
};

type ToastItem = ToastInput & {
  id: number;
  variant: ToastVariant;
};

type ToastContextValue = {
  toast: (input: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

type ToastProviderProps = {
  children: React.ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const value = useMemo<ToastContextValue>(
    () => ({
      toast: (input) => {
        const id = Date.now();
        const item: ToastItem = {
          ...input,
          id,
          variant: input.variant ?? "info",
        };

        setToasts((current) => [...current, item]);
        window.setTimeout(() => {
          setToasts((current) => current.filter((toast) => toast.id !== id));
        }, 3200);
      },
    }),
    [],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-20 z-50 grid w-[calc(100vw-2rem)] max-w-sm gap-3">
        {toasts.map((toast) => (
          <div
            className={cn(
              "rounded-lg border bg-white p-4 shadow-soft",
              toast.variant === "success" && "border-sage-100",
              toast.variant === "error" && "border-destructive/30",
            )}
            key={toast.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{toast.title}</p>
                {toast.description ? (
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    {toast.description}
                  </p>
                ) : null}
              </div>
              <Button
                aria-label="알림 닫기"
                onClick={() =>
                  setToasts((current) => current.filter((item) => item.id !== toast.id))
                }
                size="icon"
                variant="ghost"
              >
                <X className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider.");
  }

  return context;
}
