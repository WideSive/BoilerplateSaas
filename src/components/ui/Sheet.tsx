"use client";

import * as SheetPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import * as React from "react";

interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "bottom" | "left" | "right";
}

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;

const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(({ className, side = "right", children, ...props }, ref) => {
  const sideVariants = {
    top: "animate-slide-in-from-top fixed inset-x-0 top-0 h-1/3",
    bottom: "animate-slide-in-from-bottom fixed inset-x-0 bottom-0 h-1/3",
    left: "animate-slide-in-from-left fixed inset-y-0 left-0 w-80",
    right: "animate-slide-in-from-right fixed inset-y-0 right-0 w-80",
  };

  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="fixed inset-0 bg-black/50" />
      <SheetPrimitive.Content ref={ref} className={`${sideVariants[side]} bg-background p-6 shadow-lg ${className}`} {...props}>
        {children}
        <SheetPrimitive.Close className="absolute top-4 right-4">
          <X className="h-5 w-5" />
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
});
SheetContent.displayName = "SheetContent";

export { Sheet, SheetContent, SheetTrigger };
