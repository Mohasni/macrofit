import { describe, expect, it } from 'vitest'
import { phaseBands } from './chart'

describe('bandes de phase des graphiques', () => {
  it('va du début à la fin, ou à aujourd’hui si la phase est en cours, coupée à la période', () => {
    const bands = phaseBands('2026-11-23', '2026-12-22', [
      { id: 1, goal: 'BULK', startDate: '2026-09-01', endDate: '2026-12-01' },
      { id: 2, goal: 'CUT', startDate: '2026-12-02', endDate: '2026-12-10' },
      { id: 3, goal: 'RECOMP', startDate: '2026-12-11', endDate: null },
    ])

    expect(bands.map((band) => [band.id, band.x1, band.x2])).toEqual([
      [1, '2026-11-23', '2026-12-01'],
      [2, '2026-12-02', '2026-12-10'],
      [3, '2026-12-11', '2026-12-22'],
    ])
    // Les vraies dates restent disponibles pour la légende.
    expect(bands[0]?.startDate).toBe('2026-09-01')
    expect(bands[2]?.endDate).toBeNull()
  })
})
