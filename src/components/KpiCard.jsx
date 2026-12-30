import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function KpiCard({
  title,
  value,
  sublabel,
  delta,
  deltaGood = true,
  accent = '#00F5D4',
  icon: Icon,
}) {
  const isUp = typeof delta === 'string' && delta.startsWith('+')
  const DeltaIcon = isUp ? ArrowUpRight : ArrowDownRight
  const deltaColor = deltaGood ? 'text-[#00F5D4]' : 'text-[#FF5C77]'

  return (
    <div className="card-surface relative overflow-hidden rounded-xl p-4 transition-colors hover:border-slate-500/30">
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-85"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent 80%)` }}
      />
      <div className="flex items-start justify-between gap-3">
        <span className="text-[12px] font-medium uppercase tracking-wider text-slate-400">
          {title}
        </span>
        {Icon && (
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10"
            style={{ backgroundColor: `${accent}18`, color: accent }}
          >
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>

      <div className="mt-2.5 flex items-baseline gap-2.5">
        <span className="font-mono text-2xl font-bold tracking-tight text-white tabular-nums">
          {value}
        </span>
        {delta && (
          <span className={`inline-flex items-center gap-0.5 font-mono text-xs font-semibold tabular-nums ${deltaColor}`}>
            <DeltaIcon className="h-3.5 w-3.5" />
            {delta}
          </span>
        )}
      </div>

      {sublabel && (
        <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{sublabel}</p>
      )}
    </div>
  )
}
