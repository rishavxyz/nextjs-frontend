"use client";

import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

type AppDialogProps = {
  trigger: React.ReactNode | string;
  title: string;
  description?: React.ReactNode | string;
  children: React.ReactNode | string;
  className?: string;
  open?: boolean;
  onOpenChange?: (b: boolean) => void;
};
export function AppDialog({
  children,
  title,
  description,
  trigger,
  className,
  open,
  onOpenChange,
}: AppDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild={typeof trigger != "string"}>
        {trigger}
      </DialogTrigger>
      <DialogContent className="w-sm">
        <DialogHeader>
          <DialogTitle className="text-center">{title}</DialogTitle>
          {description && (
            <DialogDescription asChild={typeof description != "string"}>
              <div className="my-2 grid gap-2 text-center text-white w-full">
                {description}
              </div>
            </DialogDescription>
          )}
        </DialogHeader>
        <div className={cn("grid gap-5", className)}>{children}</div>
      </DialogContent>
    </Dialog>
  );
}
