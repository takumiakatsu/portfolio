import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { AXES, GROUPS } from './lib/works';
import { workRuleIssues } from './lib/work-rules';

const works = defineCollection({
  loader: glob({
    pattern: '*/index.mdx',
    base: './src/content/works',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z
      .object({
        no: z.string(),
        title: z.string(),
        group: z.enum(GROUPS),
        year: z.number().int(),
        type: z.string(),
        collab: z.enum(['個人', '共同']),
        myPart: z.string().optional(),
        axis: z.array(z.enum(AXES)).min(1),
        status: z.enum(['公開', '準備中']),
        /** true にすると、サイトのどこにも出さない（ファイルは残す）。 */
        hidden: z.boolean().optional(),
        /** true にすると、トップのカードの並びの最後へ送る（目次は番号順のまま）。 */
        order: z.number().int().optional(),
        cover: image().optional(),
        coverInBody: z.boolean().optional(),
        thumbnail: image().optional(),
        thumbnailAlt: z.string().optional(),
        icon: image().optional(),
        coverAlt: z.string().optional(),
        coverCaption: z.string().optional(),
        coverPosition: z.string().regex(/^\d{1,3}% \d{1,3}%$/).optional(),
        claim: z.string(),
        tools: z.array(z.string()).optional(),
        video: z.url().optional(),
      })
      .superRefine((d, ctx) => {
        for (const message of workRuleIssues(d)) ctx.addIssue({ code: 'custom', message });
      }),
});

export const collections = { works };
