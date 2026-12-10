import { ValidationError } from '@/lib/form-errors';
import type { Method, RequestPayload, VisitHelperOptions } from '@inertiajs/core';
import { router } from '@inertiajs/react';

/**
 * An Inertia visit as a promise, so `useAppForm` can await it: resolves once
 * the visit finishes, rejects with a `ValidationError` when the server sends
 * errors back.
 */
const submit = (method: Method, url: string, data: RequestPayload, options: VisitHelperOptions = {}) =>
    new Promise<void>((resolve, reject) => {
        router.visit(url, {
            ...options,
            method,
            data,
            onError: (errors) => reject(new ValidationError(errors)),
            // Runs after `onError` too; a settled promise ignores it.
            onFinish: () => resolve(),
        });
    });

export { submit };
