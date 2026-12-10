import { FlashToaster } from '@/components/flash-toaster';
import { Footer } from '@/components/footer';
import { NewSignInBanner } from '@/components/new-sign-in-banner';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ReactNode } from 'react';

export default function AppLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-svh flex-col bg-background text-foreground">
            <main className="flex flex-1 flex-col">
                <div className="flex h-svh flex-col">
                    <div className="h-16 shrink-0 bg-red-300"></div>
                    <NewSignInBanner />
                    <div className="min-h-0 flex-1">
                        <ScrollArea className="h-full bg-amber-100">
                            {children}
                            <Footer />
                        </ScrollArea>
                    </div>
                </div>
            </main>
            <FlashToaster position="bottom-right" />
        </div>
    );
}
