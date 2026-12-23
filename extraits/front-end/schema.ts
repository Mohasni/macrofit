import { z } from 'zod'
import type { TargetsRequest } from './types'

export interface TargetRule {
  name: string
  required: string
  min: number
  belowMin: string
  max: number
  aboveMax: string
}

/** Un nombre tapé dans un champ texte (virgule ou point). Les messages sont ceux de l'API, mot pour mot. */
export function targetField(rule: TargetRule) {
  return z
    .string()
    .trim()
    .min(1, rule.required)
    .transform((text, ctx) => {
      const match = /^-?\d+(?:[.,](\d+))?$/.exec(text)
      if (!match) {
        ctx.addIssue({ code: 'custom', message: 'Valeur non reconnue pour ce champ.' })
        return z.NEVER
      }
      const value = Number(text.replace(',', '.'))
      if (value < rule.min) {
        ctx.addIssue({ code: 'custom', message: rule.belowMin })
      } else if (value > rule.max) {
        ctx.addIssue({ code: 'custom', message: rule.aboveMax })
      } else if ((match[1]?.length ?? 0) > 2) {
        ctx.addIssue({ code: 'custom', message: `${rule.name} : 2 décimales au plus.` })
      }
      return value
    })
}

export const targetsSchema = z.object({
  targetKcal: targetField({
    name: 'Calories',
    required: 'Indique tes calories.',
    min: 1000,
    belowMin: "Les calories doivent être d'au moins 1 000 kcal.",
    max: 6000,
    aboveMax: 'Les calories ne peuvent pas dépasser 6 000 kcal.',
  }),
  // … protéines, glucides et lipides suivent le même modèle
})

/** Ce que les champs contiennent (texte tapé). */
export type TargetsFormValues = z.input<typeof targetsSchema>

/** Ce que le schéma produit : exactement le corps attendu par l'API. */
export type TargetsFormOutput = z.output<typeof targetsSchema>

/** Garde-fou à la compilation : si `TargetsRequest` change sans le schéma, `tsc` échoue ici. */
type SameShape<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
export const TARGETS_SCHEMA_MATCHES_DTO: SameShape<TargetsFormOutput, TargetsRequest> = true
