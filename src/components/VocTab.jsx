import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { MessageSquareQuote, Sparkles, Wrench } from 'lucide-react'
import { ASPECT_SENTIMENT } from '../data/dashboardData'
import { DataBadge, SeverityBadge } from './Badges'

export function VocTab() {
  const [selectedAspect, setSelectedAspect] = useState(ASPECT_SENTIMENT[0])

  return (
    <div className="space-y-6">
      <div className="card-surface-navy rounded-xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquareQuote className="h-4 w-4 text-[#00F5D4]" />
              <h2 className="text-base font-semibold text-white">
                Aspect-Based Voice of Customer (NLP Theme Explorer)
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-300">
              Applying aspect-sentiment extraction (similar to my <strong className="text-white">TourSights</strong> capstone) to recurring public domestic-helper &amp; visa-platform review themes.
            </p>
          </div>
          <DataBadge type="modeled" />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Stacked Sentiment Bar Chart */}
          <div className="h-[310px] lg:col-span-7">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ASPECT_SENTIMENT}
                layout="vertical"
                margin={{ top: 6, right: 20, left: 10, bottom: 6 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="aspect"
                  width={160}
                  stroke="#cbd5e1"
                  fontSize={11}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [`${value}%`, undefined]}
                  contentStyle={{
                    backgroundColor: '#14161D',
                    border: '1px solid rgba(148,163,184,0.25)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="positive" name="Positive %" stackId="a" fill="#00F5D4" barSize={24} />
                <Bar dataKey="neutral" name="Neutral %" stackId="a" fill="#64748B" barSize={24} />
                <Bar dataKey="negative" name="Negative %" stackId="a" fill="#FF5C77" radius={[0, 6, 6, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Detail Inspector */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#14161D]/90 p-5 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Selected Aspect
                </span>
                <SeverityBadge level={selectedAspect.severity} />
              </div>
              <h3 className="mt-1.5 text-lg font-bold text-white">{selectedAspect.aspect}</h3>

              <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-xs">
                <div className="rounded-lg bg-[#00F5D4]/10 p-2">
                  <p className="font-bold text-[#00F5D4] text-sm tabular-nums">{selectedAspect.positive}%</p>
                  <p className="text-[10px] text-slate-400">Positive</p>
                </div>
                <div className="rounded-lg bg-slate-500/15 p-2">
                  <p className="font-bold text-slate-200 text-sm tabular-nums">{selectedAspect.neutral}%</p>
                  <p className="text-[10px] text-slate-400">Neutral</p>
                </div>
                <div className="rounded-lg bg-[#FF5C77]/12 p-2">
                  <p className="font-bold text-[#FF8599] text-sm tabular-nums">{selectedAspect.negative}%</p>
                  <p className="text-[10px] text-slate-400">Negative</p>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-200">
                {selectedAspect.themeSummary}
              </p>

              <div className="mt-3 rounded-lg border border-white/10 bg-black/30 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Illustrative Theme Example (Paraphrased)
                </p>
                <p className="mt-1 text-xs italic text-slate-300 leading-relaxed">
                  {selectedAspect.exampleTheme}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-[#F2A900]/25 bg-[#F2A900]/10 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F2A900]">
                <Wrench className="h-3.5 w-3.5" />
                Recommended Automation / BI Fix
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {selectedAspect.recommendedFix}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Aspect Selector Cards */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
            Click Any Aspect to Inspect Theme &amp; Remediation
          </h3>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
            <Sparkles className="h-3 w-3 text-[#00F5D4]" />
            Modeled shares — not scraped raw counts
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ASPECT_SENTIMENT.map((item) => {
            const active = selectedAspect.aspect === item.aspect
            return (
              <button
                key={item.aspect}
                type="button"
                onClick={() => setSelectedAspect(item)}
                className={`text-left rounded-xl p-4 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#252630] border border-[#00F5D4]/60 shadow-[0_0_0_1px_rgba(0,245,212,0.2)]'
                    : 'card-surface hover:border-slate-500/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">{item.aspect}</span>
                  <SeverityBadge level={item.severity} />
                </div>
                <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-black/40">
                  <div style={{ width: `${item.positive}%` }} className="bg-[#00F5D4]" />
                  <div style={{ width: `${item.neutral}%` }} className="bg-slate-500" />
                  <div style={{ width: `${item.negative}%` }} className="bg-[#FF5C77]" />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                  <span className="text-[#00F5D4]">{item.positive}% pos</span>
                  <span className="text-[#FF8599]">{item.negative}% neg</span>
                  <span>Vol idx: {item.volumeIndex}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
