import { FlashToaster } from "@/components/flash-toaster";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-svh flex-col bg-background text-foreground">
      <div className="flex h-svh flex-col">
        <div className="h-16 shrink-00"></div>
        <div className="min-h-0 flex-1">
          <ScrollArea className="h-full">{children}</ScrollArea>
        </div>
      </div>
      <FlashToaster position="top-center" />
    </main>
  );
}
