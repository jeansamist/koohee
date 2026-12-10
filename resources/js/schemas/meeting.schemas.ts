import { z } from 'zod';

export const guestJoinSchema = z.object({
    name: z.string().trim().min(1, 'Tell the others what to call you.').max(80, 'Keep it under 80 characters.'),
    language: z.string().min(1, "Pick the language you'll speak."),
    microphone: z.boolean(),
    camera: z.boolean(),
});
export type GuestJoinSchema = z.infer<typeof guestJoinSchema>;
