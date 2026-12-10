import { z } from 'zod';

export const listeningModes = ['voice', 'subtitles', 'both'] as const;

export const languagesSchema = z.object({
    speaks: z.string().min(1, 'Pick the language you think in.'),
    understands: z.array(z.string()),
    listening: z.enum(listeningModes),
    keep_voice: z.boolean(),
});
export type LanguagesSchema = z.infer<typeof languagesSchema>;

export const workspaceSchema = z
    .object({
        kind: z.enum(['team', 'personal']),
        name: z.string().trim().max(80, 'Keep it under 80 characters.'),
    })
    .refine((values) => values.kind === 'personal' || values.name.length > 0, {
        message: 'Give your workspace a name.',
        path: ['name'],
    });
export type WorkspaceSchema = z.infer<typeof workspaceSchema>;
