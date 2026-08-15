import { z } from 'zod';

/**
 * More precise zod schemas for PsyLog API entities.
 * These remain defensive: optional or nullable fields are allowed where the API may omit them.
 * Do NOT add defaults for domain values — missing values must be surfaced as Unknown in the UI.
 */

export const RouteSchema = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  // some APIs include shorthand keys like "oral", "insufflated"; keep both possibilities
  key: z.string().optional(),
}).passthrough();

export const DosageRangeSchema = z.object({
  label: z.string().optional(),
  min_mg: z.number().nullable().optional(),
  max_mg: z.number().nullable().optional(),
  notes: z.string().nullable().optional(),
}).passthrough();

export const DosageByRouteSchema = z.record(z.string(), z.array(DosageRangeSchema)).optional();

export const DurationStageSchema = z.object({
  stage: z.string().optional(),
  name: z.string().optional(),
  min_minutes: z.number().nullable().optional(),
  max_minutes: z.number().nullable().optional(),
  notes: z.string().nullable().optional(),
}).passthrough();

export const EffectGroupSchema = z.record(z.string(), z.array(z.string())).optional();

export const InteractionSchema = z.object({
  substance: z.string().optional(),
  severity: z.string().optional(),
  notes: z.string().optional(),
}).passthrough();

export const PharmacologySchema = z.object({
  mechanism: z.string().nullable().optional(),
  targets: z.array(z.string()).optional(),
  notes: z.string().nullable().optional(),
}).passthrough();

export const ToleranceSchema = z.object({
  notes: z.string().optional(),
}).passthrough();

export const StructureSchema = z.object({
  id: z.union([z.string(), z.number()]).optional(),
  svg: z.string().optional(), // some APIs provide SVG or image data
  image_url: z.string().optional(),
}).passthrough();

export const SubstanceSchema = z.object({
  id: z.union([z.string(), z.number()]).optional(),
  slug: z.string().optional(),
  name: z.string().optional(),
  aliases: z.array(z.string()).optional(),
  category: z.string().optional(),
  summary: z.string().nullable().optional(),
  routes: z.array(z.union([z.string(), RouteSchema])).optional(),
  dosage: DosageByRouteSchema,
  duration: z.array(DurationStageSchema).optional(),
  effects: EffectGroupSchema,
  interactions: z.array(InteractionSchema).optional(),
  pharmacology: PharmacologySchema.optional(),
  tolerance: ToleranceSchema.optional(),
  structure: StructureSchema.optional(),
}).passthrough();

export const SubstancesArraySchema = z.array(SubstanceSchema).optional();

export type Substance = z.infer<typeof SubstanceSchema>;
export type DosageRange = z.infer<typeof DosageRangeSchema>;
