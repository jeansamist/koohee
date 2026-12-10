import { rules } from '@/lib/validation';
import { z } from 'zod';

/**
 * Shapes the auth endpoints accept. One schema per request: the form validates
 * with it and the request is typed by it, so they cannot drift.
 */

export const signUpSchema = z.object({
    name: rules.name(),
    email: rules.email(),
    password: rules.newPassword(),
    terms: rules.accepted('Please accept the terms to continue.'),
});
export type SignUpSchema = z.infer<typeof signUpSchema>;
