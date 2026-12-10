import { z } from 'zod';

/**
 * Shared field schemas. Keep validation rules here rather than in pages, so
 * the same rule cannot drift between two forms.
 */

export const PASSWORD_MIN_LENGTH = 12;

const name = () => z.string().trim().min(1, 'Tell us your name.').max(255, 'Keep it under 255 characters.');

const email = () => {
    const incomplete = 'That address looks incomplete. Check for a missing @ or domain.';

    return z.string().trim().min(1, incomplete).pipe(z.email(incomplete));
};

const newPassword = () =>
    z.string().min(PASSWORD_MIN_LENGTH, {
        error: (issue) =>
            `${PASSWORD_MIN_LENGTH} characters minimum. You're at ${typeof issue.input === 'string' ? issue.input.length : 0}.`,
    });

/** The 6-digit codes sent by email or shown by an authenticator app. */
const code = () => z.string().regex(/^\d{6}$/, 'Enter the 6-digit code.');

/** A checkbox the user must tick, typed as `boolean` so it can start unticked. */
const accepted = (message: string) => z.boolean().refine((value) => value, message);

export const rules = { name, email, newPassword, code, accepted };
