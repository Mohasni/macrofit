import { Cell, PolarAngleAxis, RadialBar, RadialBarChart } from 'recharts'
import { formatKcal } from '../../lib/format'
import { NUTRIENTS, fillOf, formatPercent } from './nutrients'
import type { Ring } from './types'

const SIZE = 232

function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : true
}

/**
 * Les 4 anneaux du tableau de bord, avec Recharts :
 * calories dehors puis protéines, glucides, lipides. Au centre : les calories du jour.
 */
export function NutrientRings({ rings }: { rings: Ring[] }) {
  const kcal = rings.find((ring) => ring.nutrient === 'KCAL')
  // Recharts dessine la première donnée au centre : on inverse pour mettre les calories dehors.
  const data = [...rings].reverse().map((ring) => ({ name: ring.nutrient, value: fillOf(ring) }))
  const label = rings
    .map((ring) => `${NUTRIENTS[ring.nutrient].label} ${formatPercent(ring)}`)
    .join(', ')

  return (
    <figure className="flex flex-col items-center gap-4">
      {/* Le dessin est caché aux lecteurs d'écran : ce texte dit la même chose. */}
      <p className="sr-only">Anneaux du jour : {label}.</p>
      <div aria-hidden="true" className="relative rounded-full border border-border bg-surface p-3">
        <div className="rounded-full border border-hairline p-1.5">
          <RadialBarChart
            width={SIZE}
            height={SIZE}
            data={data}
            innerRadius="40%"
            outerRadius="100%"
            startAngle={90}
            endAngle={-270}
            barSize={11}
            accessibilityLayer={false}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} axisLine={false} />
            <RadialBar
              dataKey="value"
              cornerRadius={8}
              background={{ fill: 'var(--color-ring-track)' }}
              isAnimationActive={!prefersReducedMotion()}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={NUTRIENTS[entry.name].fill}
                  data-testid={`anneau-${entry.name}`}
                />
              ))}
            </RadialBar>
          </RadialBarChart>
        </div>
        {kcal && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-serif text-[28px] leading-none tabular-nums">
              {formatKcal(kcal.consumed)}
            </span>
            <span className="mt-1 text-[10px] font-bold tracking-[0.1em] text-text-2 uppercase tabular-nums">
              sur {formatKcal(kcal.target)} kcal
            </span>
          </div>
        )}
      </div>
      <figcaption className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] text-text-2">
        {rings.map((ring) => (
          <span key={ring.nutrient} className="inline-flex items-center gap-1.5">
            <i
              aria-hidden="true"
              className={`inline-block h-2.5 w-2.5 rounded-full ${NUTRIENTS[ring.nutrient].barClass}`}
            />
            {NUTRIENTS[ring.nutrient].label}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
