import { z } from 'zod';

/**
 * Zod schemas for PsyLog API entities.
 *
 * These schemas are intentionally defensive: most fields are optional and the root objects are .passthrough()
 * so that the app won't crash if the API adds extra fields.
 *
 * IMPORTANT: Do not add default values that invent data. If a field is missing, UI must display "Unknown" / "Not available".
 */

export const DosageRangeSchema = z.object({
  label: z.string().optional(),
  min_mg: z.number().nullable().optional(),
  max_mg: z.number().nullable().optional(),
  notes: z.string().nullable().optional(),
}).passthrough();

export const DurationStageSchema = z.object({
  stage: z.string().optional(),
  min_minutes: z.number().nullable().optional(),
  max_minutes: z.number().nullable().optional(),
  notes: z.string().nullable().optional(),
}).passthrough();

export const InteractionSchema = z.object({
  substance: z.string().optional(),
  severity: z.string().optional(),
  notes: z.string().optional(),
}).passthrough();

export const SubstanceSchema = z.object({
  id: z.union([z.string(), z.number()]).optional(),
  name: z.string().optional(),
  aliases: z.array(z.string()).optional(),
  category: z.string().optional(),
  summary: z.string().nullable().optional(),
  // routes may be an array of strings (route keys) or an array of objects depending on API
  routes: z.array(z.string()).optional(),
  // dosage: record keyed by route id -> array of ranges
  dosage: z.record(z.string(), z.array(DosageRangeSchema)).optional(),
  duration: z.array(DurationStageSchema).optional(),
  effects: z.record(z.string(), z.array(z.string())).optional(),
  interactions: z.array(InteractionSchema).optional(),
  pharmacology: z.any().optional(),
  tolerance: z.any().optional(),
}).passthrough();

export const SubstancesArraySchema = z.array(SubstanceSchema).optional();

export type Substance = z.infer<typeof SubstanceSchema>;
export type DosageRange = z.infer<typeof DosageRangeSchema>;
