import '@inertiajs/core';

// Mirrors `HandleInertiaRequests::share` and `inertia::flash` in the Rust app: keep them in sync.
declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            status: string | null;
            /** Set after a sign-in from a device this account has not used before. */
            newSignIn?: { device: string; city: string } | null;
        };
        flashDataType: {
            toast?: string;
        };
    }
}
