import * as ProgressPrimitive from "@radix-ui/react-progress";
import { forwardRef } from "react";
import { cn } from "../../lib/utils";

export const Progress = forwardRef<React.ElementRef<typeof ProgressPrimitive.Root>, React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>>(function Progress({ className, value, ...props }, ref) {
  const safeValue = Math.min(Math.max(value ?? 0, 0), 100);
  return (
    <ProgressPrimitive.Root ref={ref} value={safeValue} className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-paper/15", className)} {...props}>
      <ProgressPrimitive.Indicator className="h-full w-full flex-1 rounded-full bg-honey transition-transform duration-700 ease-out" style={{ transform: `translateX(-${100 - safeValue}%)` }} />
    </ProgressPrimitive.Root>
  );
});
