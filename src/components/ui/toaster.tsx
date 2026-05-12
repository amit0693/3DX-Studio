"use client";

import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export function Toaster() {
  const { toasts, dismiss } = useToast();
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80">
      {toasts.map(({ id, title, description, variant }) => (
        <div key={id}
          className={cn(
            "relative flex items-start gap-3 rounded-lg border p-4 shadow-lg bg-card",
            variant === "destructive" && "border-destructive bg-destructive/10"
          )}>
          <div className="flex-1">
            {title && <p className="font-semibold text-sm">{title}</p>}
            {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
          </div>
          <button onClick={() => dismiss(id)} className="text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
