import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Clock,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { KpiCard } from './KpiCard'
import { DataBadge } from './Badges'
import { INSIGHT_CARDS, INTENT_BREAKDOWN, PUBLIC_RATINGS } from '../data/dashboardData'

function DarkTooltip({ active, payload, label, unit = '' }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-slate-600/40 bg-[#14161D]/95 px-3 py-2.5 text-xs shadow-xl backdrop-blur">
      {label && <p className="mb-1.5 font-mono font-semibold text-slate-200">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey || entry.name} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color || entry.fill }}
              />
              {entry.name}
            </span>
            <span className="font-mono font-semibold text-white tabular-nums">
              {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function OverviewTab({ series, summary, intentFilter, channelFilter, onJumpTab }) {
  const isFiltered = intentFilter !== 'All Intents' || channelFilter !== 'All Channels'

  return (
    <div className="space-y-6">
      {/* Executive KPIs */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Operational Snapshot
            </h2>
            <DataBadge type="simulated" />
          </div>
          {isFiltered && (
            <span className="text-xs font-mono text-[#00F5D4]">
              Filtered: {intentFilter} · {channelFilter}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="Total Conversations"
            value={summary.totalVolume.toLocaleString()}
            delta="+14.2%"
            deltaGood
            sublabel={`Across ${series.length} weeks · ${summary.urgentShare}% flagged urgent`}
            accent="#00F5D4"
            icon={MessageSquare}
          />
          <KpiCard
            title="AI Deflection Rate"
            value={`${summary.deflectionRate.toFixed(1)}%`}
            delta="+3.8pp"
            deltaGood
            sublabel="Auto-resolved without human handoff"
            accent="#00F5D4"
            icon={Bot}
          />
          <KpiCard
            title="Bot-Loop Risk Rate"
            value={`${summary.loopRate.toFixed(1)}%`}
            delta="-2.6pp"
            deltaGood
            sublabel="Repeated-intent loops needing advisor rescue"
            accent="#F2A900"
            icon={AlertTriangle}
          />
          <KpiCard
            title="Avg Resolution · SLA"
            value={`${summary.avgResHrs.toFixed(1)}h`}
            delta={`${summary.slaMet.toFixed(0)}% SLA`}
            deltaGood={summary.slaMet >= 78}
            sublabel={`Est. CSAT ${summary.csat.toFixed(2)}★ (vs 1.9★ employer app)`}
            accent={summary.slaMet >= 78 ? '#00F5D4' : '#FF5C77'}
            icon={Clock}
          />
        </div>
      </div>

      {/* Main Chart Row: Public Rating Gap + Weekly Deflection Trend */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Verified Public Rating Gap */}
        <div className="card-surface-navy rounded-xl p-5 lg:col-span-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-white">
                Public Brand vs. App Rating Gap
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Approx. public ratings — why post-sale AI support matters most
              </p>
            </div>
            <DataBadge type="public" />
          </div>

          <div className="mt-4 h-[230px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={PUBLIC_RATINGS}
                layout="vertical"
                margin={{ top: 4, right: 26, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 5]}
                  ticks={[0, 1, 2, 3, 4, 5]}
                  stroke="#94a3b8"
                  fontSize={11}
                  tickFormatter={(v) => `${v}★`}
                />
                <YAxis
                  type="category"
                  dataKey="channel"
                  width={132}
                  stroke="#cbd5e1"
                  fontSize={11}
                  tickLine={false}
                />
                <Tooltip content={<DarkTooltip unit="★" />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="rating" name="Approx. Rating" radius={[0, 6, 6, 0]} barSize={24}>
                  {PUBLIC_RATINGS.map((row) => (
                    <Cell
                      key={row.id}
                      fill={
                        row.sentiment === 'positive'
                          ? '#00F5D4'
                          : row.sentiment === 'warning'
                          ? '#F2A900'
                          : '#FF5C77'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
            {PUBLIC_RATINGS.map((item) => (
              <div key={item.id} className="rounded-lg border border-white/8 bg-black/20 px-2.5 py-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate font-medium text-slate-200">{item.channel.split(' (')[0]}</span>
                  <span
                    className="font-mono font-bold tabular-nums"
                    style={{
                      color:
                        item.sentiment === 'positive'
                          ? '#00F5D4'
                          : item.sentiment === 'warning'
                          ? '#F2A900'
                          : '#FF5C77',
                    }}
                  >
                    {item.rating.toFixed(1)}★
                  </span>
                </div>
                <p className="mt-0.5 text-[10px] text-slate-400">{item.reviewCountLabel}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Trend */}
        <div className="card-surface rounded-xl p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-white">
                AI Deflection vs. Human Escalation & Loop Risk
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Weekly conversation routing volume — loop spikes drop after W6 guardrail rollout
              </p>
            </div>
            <DataBadge type="simulated" />
          </div>

          <div className="mt-4 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series} margin={{ top: 10, right: 24, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradBot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F5D4" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#00F5D4" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradHuman" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#60A5FA" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="gradLoop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F2A900" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#F2A900" stopOpacity={0.04} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip content={<DarkTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                <Area
                  type="monotone"
                  dataKey="botResolved"
                  name="AI Resolved"
                  stroke="#00F5D4"
                  strokeWidth={2}
                  fill="url(#gradBot)"
                />
                <Area
                  type="monotone"
                  dataKey="humanEscalated"
                  name="Human Escalated"
                  stroke="#60A5FA"
                  strokeWidth={2}
                  fill="url(#gradHuman)"
                />
                <Area
                  type="monotone"
                  dataKey="loopFlagged"
                  name="Bot-Loop Flagged"
                  stroke="#F2A900"
                  strokeWidth={2}
                  fill="url(#gradLoop)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Insight Cards + Intent Risk Summary */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Executive Findings & Action Signals
            </h3>
            <button
              onClick={() => onJumpTab('voc')}
              className="text-xs font-medium text-[#00F5D4] hover:underline"
            >
              Explore Voice of Customer →
            </button>
          </div>
          {INSIGHT_CARDS.map((card) => {
            const Icon =
              card.severity === 'critical'
                ? ShieldAlert
                : card.severity === 'warning'
                ? TrendingUp
                : Sparkles
            const accent =
              card.severity === 'critical'
                ? '#FF5C77'
                : card.severity === 'warning'
                ? '#F2A900'
                : '#00F5D4'
            return (
              <div key={card.id} className="card-surface rounded-xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" style={{ color: accent }} />
                    <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: accent }}>
                      {card.tag}
                    </span>
                  </div>
                  <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                    {card.metric}
                  </span>
                </div>
                <h4 className="mt-2 text-sm font-semibold text-white">{card.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{card.body}</p>
              </div>
            )
          })}
        </div>

        <div className="card-surface rounded-xl p-5 lg:col-span-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-white">Loop-Risk by Intent</h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Latest week volume vs. % of conversations hitting bot loops
              </p>
            </div>
            <DataBadge type="simulated" label="Simulated" />
          </div>

          <div className="mt-4 h-[230px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INTENT_BREAKDOWN} margin={{ top: 8, right: 12, left: -12, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis
                  dataKey="intent"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickFormatter={(v) => v.split(' ')[0]}
                />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<DarkTooltip unit="%" />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                <Bar dataKey="loopRiskPct" name="Bot-Loop Risk" radius={[6, 6, 0, 0]} barSize={32}>
                  {INTENT_BREAKDOWN.map((item) => (
                    <Cell
                      key={item.intent}
                      fill={
                        item.loopRiskPct >= 14
                          ? '#FF5C77'
                          : item.loopRiskPct >= 8
                          ? '#F2A900'
                          : '#00F5D4'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 rounded-lg border border-[#00F5D4]/20 bg-[#00F5D4]/6 p-3 text-xs text-slate-200">
            <div className="flex items-center gap-1.5 font-semibold text-[#00F5D4]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Analyst Takeaway
            </div>
            <p className="mt-1 text-slate-300 leading-relaxed">
              Test the <strong className="text-white">Loop-Guard Simulator</strong> tab to model how
              auto-escalating urgent visa chats impacts CSAT vs. advisor load.
            </p>
            <button
              onClick={() => onJumpTab('chatbot')}
              className="mt-2 inline-flex items-center rounded-md bg-[#00F5D4]/15 px-2.5 py-1 text-[11px] font-semibold text-[#00F5D4] hover:bg-[#00F5D4]/25"
            >
              Open Chatbot Lab →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
