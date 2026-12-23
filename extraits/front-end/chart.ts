import type { PhaseBand } from './types'

/** Une bande prête à dessiner : coupée aux bornes de la période (`x1`/`x2`), avec ses vraies dates. */
export interface Band extends PhaseBand {
  x1: string
  x2: string
}

/**
 * Chaque phase (sèche, prise de masse…) devient une bande derrière les graphiques, de son début à sa fin, ou à
 * aujourd'hui si elle est en cours. Une phase hors de la période affichée est ignorée.
 */
export function phaseBands(from: string, to: string, phases: readonly PhaseBand[]): Band[] {
  return phases
    .map((phase) => ({
      ...phase,
      x1: phase.startDate < from ? from : phase.startDate,
      x2: phase.endDate === null || phase.endDate > to ? to : phase.endDate,
    }))
    .filter((band) => band.x1 <= band.x2)
}
